"use client"
import { Button } from '@/components/ui/button'
import { db } from '@/utils/db'
import { MockInterview } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import { Lightbulb, WebcamIcon } from 'lucide-react'
import Link from 'next/link'
import React, { use, useEffect, useState } from 'react'
import Webcam from 'react-webcam'

const Interview = ({ params }) => {
  const resolvedParams = use(params)
  const [interviewData, setInterviewData] = useState(null)
  const [webCamEnabled, setWebCamEnabled] = useState(false)

  useEffect(() => {
    GetInterviewDetails()
  }, [])

  const GetInterviewDetails = async () => {
    const result = await db.select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, resolvedParams.interviewId))
    console.log(result)
    setInterviewData(result[0])
  }

  return (
    <div className='my-10 px-4 md:px-10 lg:px-20'>
      <h2 className='font-bold text-2xl mb-6'>
        Let's Get Started
      </h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-start'>
        {/* Left column: content + info */}
        <div className='flex flex-col gap-6'>
          <div className='flex flex-col gap-5 p-5 rounded-lg border bg-white shadow-sm'>
            <h2 className='text-lg flex flex-col gap-1'>
              <strong className='text-primary'>Job Role/Job Position</strong>
              <span className='text-gray-700'>{interviewData?.jobPosition || '—'}</span>
            </h2>
            <h2 className='text-lg flex flex-col gap-1'>
              <strong className='text-primary'>Job Description/Tech Stack</strong>
              <span className='text-gray-700'>{interviewData?.jobDescription || '—'}</span>
            </h2>
            <h2 className='text-lg flex flex-col gap-1'>
              <strong className='text-primary'>Years of Experience</strong>
              <span className='text-gray-700'>{interviewData?.jobExperience || '—'}</span>
            </h2>
          </div>

          <div className='flex flex-col gap-2 p-5 rounded-lg border border-yellow-300 bg-yellow-50'>
            <h2 className='flex items-center gap-2 text-yellow-800 font-semibold'>
              <Lightbulb className='h-5 w-5' />
              Information
            </h2>
            <p className='text-sm text-yellow-700 leading-relaxed'>
              {process.env.NEXT_PUBLIC_INFORMATION}
            </p>
          </div>
        </div>

        {/* Right column: camera */}
        <div className='flex flex-col items-center justify-center gap-5 p-5 rounded-lg border bg-secondary/30'>
          {webCamEnabled ? (
            <Webcam
              onUserMedia={() => setWebCamEnabled(true)}
              onUserMediaError={() => setWebCamEnabled(false)}
              mirrored={true}
              className='rounded-lg border'
              style={{
                height: 300,
                width: 300,
              }}
            />
          ) : (
            <>
              <WebcamIcon className='h-72 w-full p-20 bg-secondary rounded-lg border' />
              <Button onClick={() => setWebCamEnabled(true)}>
                Enable WebCam and Microphone
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Start Interview */}
      <div className='flex justify-end mt-10'>
        <Link href={`/dashboard/interview/${resolvedParams.interviewId}/start`}>
          <Button className='px-8'>
            Start Interview
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default Interview