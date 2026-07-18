import { Lightbulb, Volume2 } from 'lucide-react'

import React, { useState } from 'react'

const QuestionSection = ({ mockInterviewQuestion , activeQuestionIndex}) => {
    // const [activeQuestionIndex , setActiveQuestionIndex] = useState(0);
    const textToSpeech = (text) => {
      if('speechSynthesis' in window){
        const speech = new SpeechSynthesisUtterance(text)
        window.speechSynthesis.speak(speech)
      } else {
        alert('sorry your browser doesnot supprt ')
      }
    }
  return mockInterviewQuestion&&(
    <div className='p-5 border rounded-lg my-10'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
        {mockInterviewQuestion && mockInterviewQuestion.map((question, index) => (
          <h2
            key={index}
            className={`p-2 rounded-full text-xs md:text-sm text-center cursor-pointer ${
                activeQuestionIndex === index ? 'bg-primary text-white' : 'bg-secondary'
            }`}
          >
            Question no: {index + 1}
          </h2>
        ))}
      </div>
        <h2 className='my-5 text-md md:tet-lg'>{mockInterviewQuestion[activeQuestionIndex]?.question}</h2>
        <Volume2 className="cursor-pointer" onClick={()=>textToSpeech(mockInterviewQuestion[activeQuestionIndex]?.question)}/>
        <div className='border rounde-lg p-5 bg-blue-100 mt-20'> 
          <h2 className='flex gap-2 items-center text-blue-700'>
            <Lightbulb />
            <strong>Note: </strong>
          </h2>
          <h2 className='text-sm text-primary my-2'>{process.env.NEXT_PUBLIC_QUESTION_NOTE}</h2>
        </div>
    </div>
  )
}

export default QuestionSection