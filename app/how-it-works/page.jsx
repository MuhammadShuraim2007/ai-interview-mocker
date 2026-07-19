"use client"
import React, { useState } from 'react'
import Header from '../dashboard/_components/Header'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { UserCheck, Sparkles, Video, BarChart3, HelpCircle, ArrowRight, PlayCircle, Code, Briefcase, Star, Loader2 } from 'lucide-react'
import Link from 'next/link'

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('demo')
  const [selectedRole, setSelectedRole] = useState('frontend')
  const [userAnswer, setUserAnswer] = useState('')
  const [demoFeedback, setDemoFeedback] = useState(null)
  const [demoLoading, setDemoLoading] = useState(false)

  const steps = [
    {
      id: 1,
      title: 'Configure Your Profile',
      description: 'Input your target job role, tech stack or description, and years of experience. Our AI tailors the questions precisely to your background.',
      icon: Briefcase,
      color: 'bg-blue-50 text-blue-600 border-blue-100',
    },
    {
      id: 2,
      title: 'Generate customized Questions',
      description: 'Gemini AI generates specific, role-based behavioral and technical questions, as well as ideal answers behind the scenes.',
      icon: Sparkles,
      color: 'bg-purple-50 text-purple-600 border-purple-100',
    },
    {
      id: 3,
      title: 'Record Answers via Webcam & Mic',
      description: 'Enable your camera and microphone. Answer each question naturally by speaking or typing. Text transcripts are analyzed.',
      icon: Video,
      color: 'bg-rose-50 text-rose-600 border-rose-100',
    },
    {
      id: 4,
      title: 'Get Instant AI Feedback & Ratings',
      description: 'Compare your answers against the ideal model response. Receive detailed feedback, grammatical tips, and a performance rating.',
      icon: BarChart3,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    }
  ]

  const demoQuestions = {
    frontend: {
      question: "What is the difference between state and props in React?",
      ideal: "State is local and mutable data managed within the component itself. Props are immutable parameters passed down from a parent component.",
      presetAnswers: [
        { label: "Brief Answer", text: "State is inside a component, props are passed from parent." },
        { label: "Detailed Answer", text: "State represents the local state of the component which can change over time using setState. Props are read-only inputs passed by the parent component to configure it." }
      ]
    },
    backend: {
      question: "What is middleware in Express.js?",
      ideal: "Middleware functions are functions that have access to the request object (req), response object (res), and the next middleware function in the application’s request-response cycle.",
      presetAnswers: [
        { label: "Brief Answer", text: "It's code that runs between getting the request and sending the response." },
        { label: "Detailed Answer", text: "Middleware functions execute during the lifecycle of a request. They can perform validation, authentication, log data, or modify request/response objects before passing control to next()." }
      ]
    },
    behavioral: {
      question: "Tell me about a time you had a conflict with a teammate.",
      ideal: "Use the STAR method: describe the Situation, Task, Action you took to resolve it professionally, and the positive Result/learning.",
      presetAnswers: [
        { label: "Brief Answer", text: "We disagreed on a design, so we talked it out and chose the best option." },
        { label: "Detailed Answer", text: "We disagreed on using PostgreSQL vs MongoDB. I set up a quick benchmark showing Postgres performed better for our relational model, resolving the debate productively." }
      ]
    }
  }

  const handleDemoSubmit = (e) => {
    e.preventDefault()
    if (!userAnswer.trim()) return

    setDemoLoading(true)
    setDemoFeedback(null)

    setTimeout(() => {
      setDemoLoading(false)
      const idealAns = demoQuestions[selectedRole].ideal
      const lengthScore = Math.min(10, Math.floor(userAnswer.length / 15) + 3)
      const hasKeywords = idealAns.split(' ').filter(word => 
        word.length > 4 && userAnswer.toLowerCase().includes(word.toLowerCase().replace(/[.,]/g, ''))
      ).length

      const finalRating = Math.min(10, Math.max(3, lengthScore + (hasKeywords > 1 ? 2 : 0)))

      let feedbackMsg = "Good start! To improve, explain the core concepts in more detail and include structural comparisons."
      if (finalRating >= 8) {
        feedbackMsg = "Excellent answer! You correctly identified the main concepts and structured them clearly. Perfect explanation."
      } else if (finalRating >= 6) {
        feedbackMsg = "Solid response. You hit the main points but could expand on the operational mechanics or concrete use cases."
      }

      setDemoFeedback({
        rating: finalRating,
        feedback: feedbackMsg,
        ideal: idealAns
      })
    }, 1500)
  }

  const faqs = [
    {
      q: "How does the AI grade my answers?",
      a: "Our system records your spoken answer (via speech-to-text) or typed text, then compares it against the job description and an ideal answer generated by Gemini AI. The AI reviews completeness, technical vocabulary, and clarity to issue a rating from 1 to 10."
    },
    {
      q: "Do I need to turn on my camera and microphone?",
      a: "For the full mock interview experience, yes! Enabling your webcam and mic mimics the pressure of a real video interview. However, if you do not have a camera or prefer not to use it, you can still read questions and participate using typed answers."
    },
    {
      q: "Is my recording data saved or shared?",
      a: "We value your privacy. The webcam feed is rendered locally inside your browser and is never uploaded or saved to our servers. Only the text transcript is processed by the AI to compute your rating and feedback."
    },
    {
      q: "Can I generate interviews for any job role?",
      a: "Absolutely. You can specify any job title (e.g., Senior iOS Engineer, HR Manager, Sales Lead) and provide the exact tech stack or job description. The AI dynamically adapts and generates highly contextual questions."
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Header />

      <main className="flex-1 mx-5 md:mx-20 lg:mx-36 py-12">
        {/* Page Hero */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-indigo-100">
            <PlayCircle className="h-3.5 w-3.5" />
            Learn the workflow
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            How does it work?
          </h1>
          <p className="mt-4 text-slate-500 text-lg">
            Prepare, practice, and evaluate. Our step-by-step AI system guides you from setup to instant analytical feedback.
          </p>
        </div>

        {/* Stepper Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={step.id} className="relative bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-start hover:shadow-md transition-shadow">
                {idx < 3 && (
                  <div className="hidden md:block absolute top-12 -right-6 w-12 h-0.5 border-t-2 border-dashed border-slate-200 z-10" />
                )}
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center border mb-6 ${step.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xxs font-bold text-indigo-600 uppercase tracking-widest block mb-1">Step 0{step.id}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>

        {/* Interactive Simulator Section */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden p-8 mb-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Try it out right now</h2>
              <p className="text-slate-500 text-sm mt-1">Get a feel for the AI feedback experience in 30 seconds</p>
            </div>

            {/* Role selection tabs */}
            <div className="flex justify-center gap-3 mb-8">
              <button
                onClick={() => { setSelectedRole('frontend'); setUserAnswer(''); setDemoFeedback(null); }}
                className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  selectedRole === 'frontend' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Frontend Developer
              </button>
              <button
                onClick={() => { setSelectedRole('backend'); setUserAnswer(''); setDemoFeedback(null); }}
                className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  selectedRole === 'backend' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Backend Developer
              </button>
              <button
                onClick={() => { setSelectedRole('behavioral'); setUserAnswer(''); setDemoFeedback(null); }}
                className={`px-4 py-2 text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                  selectedRole === 'behavioral' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Behavioral (STAR)
              </button>
            </div>

            {/* Question card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">Question</span>
              <p className="text-slate-800 font-semibold text-lg">
                {demoQuestions[selectedRole].question}
              </p>

              {/* Preset suggestion helpers */}
              <div className="flex gap-2 mt-4 flex-wrap">
                <span className="text-xs text-slate-400 self-center mr-1">Autofill sample:</span>
                {demoQuestions[selectedRole].presetAnswers.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setUserAnswer(preset.text)}
                    className="text-xs bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleDemoSubmit} className="space-y-4">
              <textarea
                required
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={4}
                className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-2xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 resize-none"
              />

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={demoLoading || !userAnswer.trim()}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-6 py-5 cursor-pointer flex items-center gap-1.5"
                >
                  {demoLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Analyzing response...
                    </>
                  ) : (
                    <>
                      Get Quick Feedback <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>

            {/* Feedback Display */}
            {demoFeedback && (
              <div className="mt-8 border-t border-slate-100 pt-8 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-3 text-center md:border-r border-slate-100 md:pr-6 pb-6 md:pb-0">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">AI Rating</span>
                    <div className="h-20 w-20 bg-indigo-50 border border-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2 text-indigo-700 font-extrabold text-3xl">
                      {demoFeedback.rating}<span className="text-indigo-400 text-xs">/10</span>
                    </div>
                    <div className="flex justify-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4.5 w-4.5 ${
                            i < Math.round(demoFeedback.rating / 2) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-9 space-y-4">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">AI Feedback</span>
                      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100 font-medium">
                        {demoFeedback.feedback}
                      </p>
                    </div>

                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Ideal Model Answer</span>
                      <p className="text-sm text-emerald-800 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/50 italic">
                        "{demoFeedback.ideal}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* FAQ Accordion Section */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm mt-1">Get quick answers to common questions about the platform</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4 w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="bg-white border border-slate-200 rounded-2xl px-6 py-1 shadow-sm overflow-hidden"
              >
                <AccordionTrigger className="text-slate-950 font-bold text-left text-base hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-gradient-to-r from-indigo-900 to-violet-950 text-white rounded-3xl p-8 md:p-12 text-center shadow-lg">
          <h2 className="text-3xl font-extrabold mb-4">Ready to start practicing?</h2>
          <p className="text-indigo-200/90 text-base max-w-lg mx-auto mb-8">
            Create your first custom mock interview session and experience full audio-visual analysis.
          </p>
          <div className="flex justify-center">
            <Link href="/dashboard">
              <Button className="bg-white hover:bg-slate-100 text-indigo-950 font-bold text-base px-8 py-6 rounded-2xl shadow-lg transition-transform hover:scale-[1.02] cursor-pointer">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}

export default HowItWorks
