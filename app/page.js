"use client"
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserButton, SignInButton, useUser } from "@clerk/nextjs";
import { Sparkles, MessageSquareText, Gauge, ArrowRight } from "lucide-react";

export default function Home() {
  const { isSignedIn } = useUser();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between px-8 py-4 shadow-sm bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" width={40} height={40} alt="logo" />
          <h1 className="font-bold text-xl text-primary">Logoipsum</h1>
        </div>

        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
          <Link href="/questions" className="hover:text-primary transition-colors">Questions</Link>
          <Link href="/upgrade" className="hover:text-primary transition-colors">Upgrade</Link>
          <Link href="/how-it-works" className="hover:text-primary transition-colors">How it works</Link>
        </nav>

        <div>
          {isSignedIn ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <SignInButton mode="modal">
              <Button>Get Started</Button>
            </SignInButton>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-secondary/30 via-white to-white relative overflow-hidden">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <Sparkles className="h-4 w-4" />
          Powered by Google Gemini AI
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-gray-900 max-w-3xl leading-tight">
          Ace Your Next Interview with{" "}
          <span className="text-primary">AI-Powered Mock Interviews</span>
        </h2>

        <p className="text-gray-500 mt-6 max-w-xl text-lg">
          Practice real interview questions, get instant AI feedback, and
          build the confidence you need to land your dream job.
        </p>

        <div className="flex items-center gap-4 mt-9">
          {isSignedIn ? (
            <Link href="/dashboard">
              <Button className="px-8 py-6 text-lg gap-2">
                Go to Dashboard <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          ) : (
            <SignInButton mode="modal">
              <Button className="px-8 py-6 text-lg gap-2">
                Start Practicing Now <ArrowRight className="h-5 w-5" />
              </Button>
            </SignInButton>
          )}
        </div>

        <div className="flex flex-wrap justify-center gap-10 mt-16 text-gray-600">
          <div>
            <h3 className="text-3xl font-bold text-primary">10K+</h3>
            <p className="text-sm">Interviews Practiced</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-primary">95%</h3>
            <p className="text-sm">Users Feel More Confident</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-primary">24/7</h3>
            <p className="text-sm">AI Availability</p>
          </div>
        </div>
      </main>

      <section className="px-8 py-20 bg-white">
        <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-12">
          Everything you need to prepare, in one place
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center p-6 rounded-xl border hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-3 rounded-full mb-4">
              <MessageSquareText className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold text-lg mb-2">Real Interview Questions</h4>
            <p className="text-gray-500 text-sm">
              Practice with role-specific questions generated based on your job title and experience level.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl border hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-3 rounded-full mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold text-lg mb-2">Instant AI Feedback</h4>
            <p className="text-gray-500 text-sm">
              Get detailed feedback and ratings on your answers right after every question.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-6 rounded-xl border hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-3 rounded-full mb-4">
              <Gauge className="h-6 w-6 text-primary" />
            </div>
            <h4 className="font-semibold text-lg mb-2">Track Your Progress</h4>
            <p className="text-gray-500 text-sm">
              Review all your past interviews and see how you're improving over time.
            </p>
          </div>
        </div>
      </section>

      <section className="px-8 py-20 bg-secondary/30 text-center">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          Ready to boost your interview confidence?
        </h3>
        <p className="text-gray-500 mb-8">
          It only takes a minute to create your first mock interview.
        </p>

        {isSignedIn ? (
          <Link href="/dashboard">
            <Button className="px-8 py-6 text-lg">Go to Dashboard</Button>
          </Link>
        ) : (
          <SignInButton mode="modal">
            <Button className="px-8 py-6 text-lg">Get Started for Free</Button>
          </SignInButton>
        )}
      </section>

      <footer className="px-8 py-6 text-center text-sm text-gray-400 border-t">
        © {new Date().getFullYear()} Logoipsum. All rights reserved.
      </footer>
    </div>
  );
} 