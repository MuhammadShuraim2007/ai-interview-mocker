"use client"
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import useSpeechToText from 'react-hook-speech-to-text'
import { Mic, StopCircle } from 'lucide-react'
import { toast } from 'sonner'
import { chatSession } from '@/utils/GeminiAIModal'
import { db } from '@/utils/db'
import { UserAnswer } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import moment from 'moment'

const RecordAnswerSection = ({ mockInterviewQuestion, activeQuestionIndex, interviewData }) => {
  const [userAnswer, setUserAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const user = useUser();
  const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
    setResults
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false
  })

  // Results update hote hi combine karke state me save karo (UI me show nahi hoga)
  useEffect(() => {
    const combinedText = results
      .map((result) => result.transcript)
      .join(' ')
    setUserAnswer(combinedText)
  }, [results])

  useEffect(() => {
    if (!isRecording && userAnswer.length > 10) {
      UpdateUserAnswer()
    }
  }, [userAnswer])

  const StartStopRecording = async () => {
    if (isRecording) {
      stopSpeechToText()
    } else {
      startSpeechToText()
    }
  }

  const UpdateUserAnswer = async () => {
    setLoading(true)
    const feedbackPrompt =
      "Question:" + mockInterviewQuestion[activeQuestionIndex]?.question +
      ", User Answer:" + userAnswer +
      ", Depends on question and user answer for given interview question please give us rating for answer and feedback as area of improvement if any in just 3 to 5 lines to improve it in JSON format with rating field and feedback field"

    try {
      const result = await chatSession.sendMessage(feedbackPrompt);
      const rawText = result.response.text()
      const mockJsonResp = rawText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim()
      console.log(mockJsonResp)
      const JsonFeedbackResp = JSON.parse(mockJsonResp)

      const resp = await db.insert(UserAnswer)
        .values({
          mockIdRef: interviewData?.mockId,
          question: mockInterviewQuestion[activeQuestionIndex]?.question,
          correctAns: mockInterviewQuestion[activeQuestionIndex]?.answer,
          userAns: userAnswer,
          feedback: JsonFeedbackResp?.feedback,
          rating: JsonFeedbackResp?.rating,
          userEmail: user?.user?.primaryEmailAddress?.emailAddress,
          createdAt: moment().format("DD-MM-YYYY")
        })

      if (resp) {
        toast("User response saved successfully")
        setUserAnswer('')
        setResults([])
      }
      setResults([])
    } catch (err) {
      console.error("Error saving user answer:", err)
      toast("Something went wrong while saving your answer")
    } finally {
      setLoading(false)
    }
  }

  const handleShowAnswer = () => {
    console.log('User Answer:', userAnswer)
  }

  return (
    <div className='flex items-center justify-center flex-col p-5 border rounded-lg bg-white shadow-sm my-10'>
      <div className='relative flex justify-center items-center my-10 bg-secondary/40 rounded-lg overflow-hidden w-full h-[300px]'>
        <Image
          src={'/images.svg'}
          width={200}
          height={200}
          alt='image'
          className='absolute z-0'
        />
        <Webcam
          mirrored={true}
          className='relative z-10 rounded-lg'
          style={{
            height: 300,
            width: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      <div className='flex gap-3 my-2'>
        <Button
          variant='outline'
          className='flex items-center gap-2'
          onClick={StartStopRecording}
        >
          {isRecording ? (
            <>
              <StopCircle className='h-4 w-4 text-red-500 animate-pulse' />
              Stop Recording
            </>
          ) : (
            <>
              <Mic className='h-4 w-4' />
              Record Answer
            </>
          )}
        </Button>

        <Button
          variant='outline'
          disabled={loading}
          className='flex items-center gap-2 bg-primary text-white'
          onClick={handleShowAnswer}
        >
          Show User Answer
        </Button>
      </div>

      {error && (
        <p className='text-red-500 text-sm mt-2'>
          Microphone access error: {error}
        </p>
      )}

      {/* results aur interimResult ki UI list yahan se hata di gayi hai
          data ab bhi collect ho raha hai, bas neeche display nahi hoga */}
    </div>
  )
}

export default RecordAnswerSection