"use client"
import React, { useState } from 'react'
import Header from '../dashboard/_components/Header'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { chatSession } from '@/utils/GeminiAIModal'
import { Search, Sparkles, Star, Loader2, BookOpen, CheckCircle, RefreshCw, Send } from 'lucide-react'
import { toast } from 'sonner'

const INITIAL_QUESTIONS = [
  {
    id: 'fe-1',
    category: 'Frontend',
    question: 'What is the Virtual DOM in React, and how does it improve performance?',
    answer: 'The Virtual DOM is a lightweight, in-memory representation of the real DOM. React uses it to track changes. When a state changes, React creates a new Virtual DOM tree, compares it with the previous one (diffing), and calculates the minimum changes needed. It then batches and applies only these changes to the real DOM (reconciliation), which avoids expensive full-page re-renders.'
  },
  {
    id: 'fe-2',
    category: 'Frontend',
    question: 'Explain the difference between state and props in React.',
    answer: 'State is mutable and managed locally within a component. A component can update its own state using setState or useState hook. Props are immutable parameters passed down from a parent component. A component cannot change its own props; they are read-only and used for configuration.'
  },
  {
    id: 'fe-3',
    category: 'Frontend',
    question: 'What is the purpose of the dependency array in React\'s useEffect hook?',
    answer: 'The dependency array controls when the effect runs. If empty `[]`, it runs once after mounting. If omitted, it runs after every render. If populated `[prop, state]`, the effect runs only when the specified variables change. React performs shallow comparison of dependencies to decide execution.'
  },
  {
    id: 'be-1',
    category: 'Backend',
    question: 'What is middleware in Node.js/Express, and how does the cycle work?',
    answer: 'Middleware functions have access to the Request (req) and Response (res) objects, and the next middleware function in the request-response cycle. They can execute code, modify request/response objects, end the request-response cycle, or call `next()` to pass control to the next middleware in line. If `next()` is not called, the request hangs.'
  },
  {
    id: 'be-2',
    category: 'Backend',
    question: 'What is the difference between SQL and NoSQL databases? When should you use which?',
    answer: 'SQL databases are relational, table-based, structured, and use SQL for querying. They are vertically scalable and support ACID properties (ideal for transactions like banking). NoSQL databases are non-relational, document or key-value based, schema-less, and horizontally scalable (ideal for high-throughput, unstructured data, and rapid scaling).'
  },
  {
    id: 'db-1',
    category: 'Databases',
    question: 'What is a database index, and what are its trade-offs?',
    answer: 'A database index is a data structure (typically a B-Tree or Hash index) that speeds up the retrieval of rows from a table. The trade-off is that while read queries become much faster, write queries (INSERT, UPDATE, DELETE) become slower because the index must also be updated. Indexes also consume additional disk space.'
  },
  {
    id: 'db-2',
    category: 'Databases',
    question: 'Explain the three primary normal forms (1NF, 2NF, 3NF) in database design.',
    answer: '1NF (First Normal Form) requires that all table cells contain atomic values (no lists or repeating groups). 2NF requires 1NF and that all non-key columns depend fully on the primary key (no partial dependencies). 3NF requires 2NF and that all non-key columns depend only on the primary key, eliminating transitive dependencies.'
  },
  {
    id: 'bh-1',
    category: 'Behavioral',
    question: 'How do you prioritize tasks when dealing with tight deadlines?',
    answer: 'Use a structured framework like the Eisenhower Matrix. I categorize tasks by urgency and importance, focus on high-impact blocking items first, communicate proactively with stakeholders to manage expectations, and break complex requirements down to ensure iterative deliverables.'
  },
  {
    id: 'bh-2',
    category: 'Behavioral',
    question: 'Tell me about a time you had a technical disagreement with a teammate. How did you resolve it?',
    answer: 'I describe the conflict objectively using facts, not emotions. I hold a focused technical discussion where we list the pros/cons of both approaches, build a quick proof-of-concept or run benchmarks if necessary, and align on the data-driven decision. If a consensus cannot be reached, I support the final team/lead decision fully.'
  }
]

const Questions = () => {
  const [questionsList, setQuestionsList] = useState(INITIAL_QUESTIONS)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  
  // Custom generation state
  const [customRole, setCustomRole] = useState('')
  const [customStack, setCustomStack] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  // AI sandbox practice state (keyed by question ID)
  const [answers, setAnswers] = useState({})
  const [grading, setGrading] = useState({})
  const [loadingGrades, setLoadingGrades] = useState({})
  const [revealedAnswers, setRevealedAnswers] = useState({})

  const categories = ['All', 'Frontend', 'Backend', 'Databases', 'Behavioral']

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
  }

  const handleCategorySelect = (category) => {
    setSelectedCategory(category)
  }

  const handleAnswerChange = (id, val) => {
    setAnswers(prev => ({ ...prev, [id]: val }))
  }

  const toggleRevealAnswer = (id) => {
    setRevealedAnswers(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const generateCustomQuestions = async (e) => {
    e.preventDefault()
    if (!customRole.trim()) return

    setIsGenerating(true)
    const prompt = `Generate 3 interview questions and answers for a ${customRole} position with tech stack/description: ${customStack}. Output ONLY a JSON array of objects, where each object has exactly "id" (string), "category" (string: 'Custom'), "question" (string), and "answer" (string). Do not wrap in markdown or any text outside JSON.`

    try {
      const result = await chatSession.sendMessage(prompt)
      const rawText = result.response.text()
      const sanitized = rawText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim()
      
      const parsed = JSON.parse(sanitized)
      if (Array.isArray(parsed)) {
        const formatted = parsed.map((item, idx) => ({
          id: `custom-${Date.now()}-${idx}`,
          category: item.category || 'Custom',
          question: item.question,
          answer: item.answer
        }))
        setQuestionsList(prev => [...formatted, ...prev])
        toast.success(`Successfully generated 3 questions for ${customRole}!`)
        setCustomRole('')
        setCustomStack('')
      } else {
        throw new Error("Invalid response format")
      }
    } catch (err) {
      console.error(err)
      toast.error("Failed to generate questions. Please try again.")
    } finally {
      setIsGenerating(false)
    }
  }

  const getAIFeedback = async (qId, questionText) => {
    const userAns = answers[qId]
    if (!userAns || !userAns.trim()) {
      toast.warning("Please type your answer first!")
      return
    }

    setLoadingGrades(prev => ({ ...prev, [qId]: true }))

    const feedbackPrompt = `Question: ${questionText}, User Answer: ${userAns}, Depends on question and user answer for given interview question please give us rating for answer and feedback as area of improvement if any in just 3 to 5 lines to improve it in JSON format with rating field and feedback field`

    try {
      const result = await chatSession.sendMessage(feedbackPrompt)
      const rawText = result.response.text()
      const sanitized = rawText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim()

      const jsonResp = JSON.parse(sanitized)
      setGrading(prev => ({
        ...prev,
        [qId]: {
          rating: jsonResp.rating,
          feedback: jsonResp.feedback
        }
      }))
      toast.success("AI feedback generated!")
    } catch (err) {
      console.error(err)
      toast.error("Failed to retrieve feedback from Gemini.")
    } finally {
      setLoadingGrades(prev => ({ ...prev, [qId]: false }))
    }
  }

  const filteredQuestions = questionsList.filter((q) => {
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          q.category.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Header />

      <main className="flex-1 mx-5 md:mx-20 lg:mx-36 py-12">
        {/* Header Hero */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 border border-indigo-100">
              <BookOpen className="h-3.5 w-3.5" />
              Practice Hub
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Question Bank</h1>
            <p className="mt-2 text-slate-500 text-sm md:text-base">
              Browse standard interview questions, toggle ideal answers, or write your response to test yourself with instant AI grading.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: List + Search + Filters */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Search and Filters Header */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl pl-9 pr-4 py-2.5 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                />
              </div>

              {/* Category selector */}
              <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Questions Accordion List */}
            {filteredQuestions.length > 0 ? (
              <Accordion type="single" collapsible className="space-y-4 w-full">
                {filteredQuestions.map((q) => {
                  const isRevealed = revealedAnswers[q.id]
                  const userAns = answers[q.id] || ''
                  const hasGrade = grading[q.id]
                  const isLoadingGrade = loadingGrades[q.id]

                  return (
                    <AccordionItem
                      key={q.id}
                      value={q.id}
                      className="bg-white border border-slate-200 rounded-2xl px-6 py-1.5 shadow-sm overflow-hidden"
                    >
                      <AccordionTrigger className="text-slate-950 font-extrabold text-left text-base hover:no-underline md:pr-4 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`text-xxs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            q.category === 'Frontend' ? 'bg-blue-100 text-blue-800' :
                            q.category === 'Backend' ? 'bg-purple-100 text-purple-800' :
                            q.category === 'Databases' ? 'bg-emerald-100 text-emerald-800' :
                            q.category === 'Behavioral' ? 'bg-amber-100 text-amber-800' :
                            'bg-indigo-100 text-indigo-800'
                          }`}>
                            {q.category}
                          </span>
                          <span className="line-clamp-2">{q.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-6 border-t border-slate-50 space-y-6">
                        
                        {/* Reveal answer section */}
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ideal Reference Answer</span>
                            <Button
                              variant="outline"
                              onClick={() => toggleRevealAnswer(q.id)}
                              className="text-xs h-8 cursor-pointer"
                            >
                              {isRevealed ? 'Hide Answer' : 'Show Ideal Answer'}
                            </Button>
                          </div>
                          {isRevealed && (
                            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                              {q.answer}
                            </p>
                          )}
                        </div>

                        {/* Practice Sandbox */}
                        <div className="space-y-3 border-t border-slate-100 pt-6">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">AI Self-Practice Sandbox</span>
                          <textarea
                            value={userAns}
                            onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                            placeholder="Type your own answer here to test yourself..."
                            rows={3}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 resize-none"
                          />
                          <div className="flex justify-end">
                            <Button
                              onClick={() => getAIFeedback(q.id, q.question)}
                              disabled={isLoadingGrade || !userAns.trim()}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 h-9 cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                            >
                              {isLoadingGrade ? (
                                <>
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Evaluating...
                                </>
                              ) : (
                                <>
                                  Get AI Rating <Send className="h-3.5 w-3.5" />
                                </>
                              )}
                            </Button>
                          </div>
                        </div>

                        {/* Sandbox Feedback display */}
                        {hasGrade && (
                          <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-xl space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4.5 w-4.5 text-indigo-600" />
                              <span className="text-sm font-extrabold text-slate-900">AI Score: </span>
                              <div className="h-7 w-12 bg-indigo-100 text-indigo-800 rounded-md flex items-center justify-center font-bold text-sm">
                                {hasGrade.rating}/10
                              </div>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed font-medium">
                              <strong>Feedback:</strong> {hasGrade.feedback}
                            </p>
                          </div>
                        )}

                      </AccordionContent>
                    </AccordionItem>
                  )
                })}
              </Accordion>
            ) : (
              <div className="bg-white border rounded-2xl p-12 text-center text-slate-500">
                <Search className="h-8 w-8 mx-auto text-slate-300 mb-3" />
                No questions found matching your search.
              </div>
            )}
          </div>

          {/* Right Column: AI Generator Form */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="h-5 w-5 text-indigo-600" />
                AI Custom Generator
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Can't find what you need? Generate custom questions using Gemini AI right here.
              </p>
            </div>

            <form onSubmit={generateCustomQuestions} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Job Role / Title</label>
                <input
                  type="text"
                  required
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                  placeholder="Ex. React Native Developer"
                  className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Tech Stack or Description (Optional)</label>
                <textarea
                  value={customStack}
                  onChange={(e) => setCustomStack(e.target.value)}
                  placeholder="Ex. Redux, Expo, JavaScript, TailwindCSS..."
                  rows={3}
                  className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-2.5 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isGenerating || !customRole.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-5 rounded-xl cursor-pointer flex items-center justify-center gap-1.5 text-sm font-semibold"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    Generate Questions <RefreshCw className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Questions
