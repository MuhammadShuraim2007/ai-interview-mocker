"use client"
import { db } from '@/utils/db'
import { MockInterview } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import { desc, eq } from 'drizzle-orm'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Calendar, Briefcase } from 'lucide-react'

function InterviewList() {
  const { user } = useUser()
  const router = useRouter()
  const [interviewList, setInterviewList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      GetInterviewList()
    }
  }, [user])

  const GetInterviewList = async () => {
    try {
      const result = await db.select()
        .from(MockInterview)
        .where(eq(MockInterview.createdBy, user?.primaryEmailAddress?.emailAddress))
        .orderBy(desc(MockInterview.id))

      setInterviewList(result)
    } catch (err) {
      console.error("Error fetching interview list:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='my-8'>
      <h2 className='font-semibold text-lg text-gray-700 mb-4'>Previous Mock Interviews</h2>

      {loading && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='h-[160px] rounded-xl bg-gray-100 animate-pulse' />
          ))}
        </div>
      )}

      {!loading && interviewList?.length === 0 && (
        <p className='text-gray-400 text-sm mt-2'>
          No previous interviews found. Create one to get started!
        </p>
      )}

      {!loading && interviewList?.length > 0 && (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
          {interviewList.map((interview, index) => (
            <div
              key={index}
              className='overflow-hidden border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow bg-white flex flex-col justify-between'
            >
              <div>
                <h2 className='font-bold text-primary text-lg truncate'>
                  {interview?.jobPosition}
                </h2>

                <div className='flex items-center gap-1.5 text-sm text-gray-500 mt-1'>
                  <Briefcase className='h-3.5 w-3.5 shrink-0' />
                  <span>{interview?.jobExperience} Years of Experience</span>
                </div>

                <div className='flex items-center gap-1.5 text-xs text-gray-400 mt-1'>
                  <Calendar className='h-3.5 w-3.5 shrink-0' />
                  <span>Created At: {interview?.createdAt}</span>
                </div>
              </div>

              <div className='flex gap-2 mt-4'>
                <Button
                  variant='outline'
                  size='sm'
                  className='flex-1 min-w-0'
                  onClick={() => router.push(`/dashboard/interview/${interview?.mockId}/feedback`)}
                >
                  Feedback
                </Button>
                <Button
                  size='sm'
                  className='flex-1 min-w-0'
                  onClick={() => router.push(`/dashboard/interview/${interview?.mockId}`)}
                >
                  Start
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default InterviewList