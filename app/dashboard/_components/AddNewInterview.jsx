"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import React, { useState } from 'react'
import { chatSession } from '@/utils/GeminiAIModal'
import { Loader2Icon } from 'lucide-react'
import { db } from '@/utils/db'
import { MockInterview } from '@/utils/schema'
import { v4 as uuidv4 } from 'uuid';
import { useUser } from '@clerk/nextjs'
import moment from 'moment/moment'
import { useRouter } from 'next/navigation'

const AddNewInterview = () => {
  const [openDialog, setOpenDialog] = useState(false)
  const [jobPosition, setJobPosition] = useState('')
  const [jobDesc, setJobDesc] = useState('')
  const [jobExperience, setJobExperience] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [jsonResponse, setJsonResponse] = useState([]);
  const { user } = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrorMsg('')

    const InputPrompt = `Job position: ${jobPosition}, Job Description: ${jobDesc}, Years of Experience: ${jobExperience}, Depends on Job Position, Job Description & Years of Experience give us ${process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT} Interview question along with Answer in JSON format, Give us question and answer field on JSON`;

    try {
      // GeminiAIModal.js ke andar hi fallback + retry logic hai,
      // isliye yahan seedha call karna kaafi hai
      const result = await chatSession.sendMessage(InputPrompt)
      const MockJsonResp = (result.response.text().replace('```json', '').replace('```', ''))
      const responseText = JSON.parse(MockJsonResp)
      setJsonResponse(responseText)
      console.log(responseText)

      if (MockJsonResp) {
        const resp = await db.insert(MockInterview)
          .values({
            mockId: uuidv4(),
            jsonMockResp: MockJsonResp,
            jobPosition: jobPosition,
            jobDescription: jobDesc,
            jobExperience: jobExperience,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format('DD-MM-YYYY')
          }).returning({ mockId: MockInterview.mockId })

        console.log("Inserted id:", resp)

        if (resp) {
          setOpenDialog(false)
          router.push(`/dashboard/interview/${resp[0]?.mockId}`)
        }
      } else {
        console.log("ERROR")
        setErrorMsg('Something went wrong while generating questions. Please try again.')
      }
    } catch (error) {
      console.error('Error generating interview questions:', error)
      setErrorMsg('Server is currently busy. Please try again in a minute.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div
        className="p-10 border rounded-lg bg-secondary hover:scale-105 shadow-md transition-all cursor-pointer"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="text-lg text-center">+ Add New</h2>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-2xl rounded-2xl p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              Tell us more about the job
            </DialogTitle>
          </DialogHeader>

          <p className="text-sm text-gray-500 -mt-2">
            Add Details about job position, Your skills and Year of experience
          </p>

          <form onSubmit={onSubmit} className="space-y-5 mt-3">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-800">
                Job Position/ Role name
              </label>
              <Input
                placeholder="Ex. Full Stack Developer"
                required
                value={jobPosition}
                onChange={(e) => setJobPosition(e.target.value)}
                className="bg-gray-100 border-0 rounded-lg h-11 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-gray-300"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-800">
                Job Description / Tech Stack in Short
              </label>
              <Textarea
                placeholder="Ex. React, Node.js, MongoDB..."
                required
                className="h-32 bg-gray-100 border-0 rounded-lg resize-none placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-gray-300"
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-800">
                No of Year Experience
              </label>
              <Input
                placeholder="Ex. 3"
                type="number"
                max="60"
                required
                value={jobExperience}
                onChange={(e) => setJobExperience(e.target.value)}
                className="bg-gray-100 border-0 rounded-lg h-11 placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-gray-300"
              />
            </div>

            {errorMsg && (
              <p className="text-sm text-red-500">{errorMsg}</p>
            )}

            <div className="flex gap-3 justify-end pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpenDialog(false)}
                disabled={loading}
                className="text-gray-400 hover:text-gray-600 hover:bg-transparent"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg px-5"
              >
                {loading ? (
                  <>
                    <Loader2Icon className="animate-spin mr-2 h-4 w-4" />
                    Generating...
                  </>
                ) : (
                  'Start Interview'
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default AddNewInterview