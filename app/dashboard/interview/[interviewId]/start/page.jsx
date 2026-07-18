// 'use client'
// import { db } from '@/utils/db'
// import { MockInterview } from '@/utils/schema'
// import { eq } from 'drizzle-orm'
// import React, { use, useEffect, useState } from 'react'
// import QuestionSection from './_components/QuestionSection'
// import RecordAnswerSection from './_components/RecordAnswerSection'

// const StartInterview = ({ params }) => {
//   const [interviewData, setInterviewData] = useState()
//   const [mockInterviewQuestion, setMockInteviewQuestion] = useState()
//   const [activeQuestionIndex , setActiveQuestionIndex] = useState(0)
//   const resolvedParams = use(params)

//   useEffect(() => {
//     GetInterviewDetails()
//   }, [])

//   const GetInterviewDetails = async () => {
//     const result = await db.select()
//       .from(MockInterview)
//       .where(eq(MockInterview.mockId, resolvedParams.interviewId))
//     console.log(result)
//     const jsonMockResp = JSON.parse(result[0].jsonMockResp)
//     setInterviewData(result[0])
//     setMockInteviewQuestion(jsonMockResp)
//     console.log(jsonMockResp)
//   }

//   return (
//     <div>
//       <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
//         <QuestionSection 
//         mockInterviewQuestion={mockInterviewQuestion} 
//         activeQuestionIndex={activeQuestionIndex}
//         />

//         <RecordAnswerSection />
//       </div>
//     </div>
//   )
// }

// export default StartInterview

'use client'
import { db } from '@/utils/db'
import { MockInterview } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import React, { use, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import QuestionSection from './_components/QuestionSection'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

// RecordAnswerSection ko dynamic import karo, ssr disable karke
// (kyunki react-hook-speech-to-text/react-webcam sirf browser mein chalte hain)
const RecordAnswerSection = dynamic(
  () => import('./_components/RecordAnswerSection'),
  { ssr: false, loading: () => <p>Loading recorder...</p> }
)

const StartInterview = ({ params }) => {
  const [interviewData, setInterviewData] = useState()
  const [mockInterviewQuestion, setMockInteviewQuestion] = useState()
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0)
  const resolvedParams = use(params)

  useEffect(() => {
    GetInterviewDetails()
  }, [])

  const GetInterviewDetails = async () => {
    const result = await db.select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, resolvedParams.interviewId))
    console.log(result)
    const jsonMockResp = JSON.parse(result[0].jsonMockResp)
    setInterviewData(result[0])
    setMockInteviewQuestion(jsonMockResp)
    console.log(jsonMockResp)
  }

  return (
    <div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
        <QuestionSection 
          mockInterviewQuestion={mockInterviewQuestion} 
          activeQuestionIndex={activeQuestionIndex}
        />

        <RecordAnswerSection 
          mockInterviewQuestion={mockInterviewQuestion} 
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}
        />
      </div>

      <div className='flex justify-end gap-3'>
          {activeQuestionIndex>0 && <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex-1)}>Previous Question</Button>}
          {activeQuestionIndex!=mockInterviewQuestion?.length-1 &&<Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex+1)}>Next Question</Button>}
          {activeQuestionIndex==mockInterviewQuestion?.length-1 && 
            <Link href={"/dashboard/interview/"+interviewData?.mockId+"/feedback"}>
              <Button>End Interview</Button>
            </Link>
          }
      </div>
    </div>
  )
}

export default StartInterview