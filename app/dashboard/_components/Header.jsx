'use client'
import { useEffect } from 'react'
import { UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  const path = usePathname()
  useEffect(() => {
    console.log(path)
  },[])
  return (
    <div className='flex p-4 items-center justify-between bg-secondary shadow-sm'>
        <Link href="/" className="cursor-pointer">
          <Image
            src="/logo.svg"
            alt="Logo"
            height={100}
            width={160}
          />
        </Link>

        <ul className='hidden md:flex gap-6'>
          <Link href="/dashboard">
            <li className={`font-sans text-base font-medium hover:text-primary hover:font-bold transition-all cursor-pointer ${path === '/dashboard' ? 'text-primary font-bold' : ''} `}>Dashboard</li>
          </Link>
          <Link href="/questions">
            <li className={`font-sans text-base font-medium hover:text-primary hover:font-bold transition-all cursor-pointer ${path === '/questions' ? 'text-primary font-bold' : ''} `}>Questions</li>
          </Link>
          <Link href="/upgrade">
            <li className={`font-sans text-base font-medium hover:text-primary hover:font-bold transition-all cursor-pointer ${path === '/upgrade' ? 'text-primary font-bold' : ''} `}>Upgrade</li>
          </Link>
          <Link href="/how-it-works">
            <li className={`font-sans text-base font-medium hover:text-primary hover:font-bold transition-all cursor-pointer ${path === '/how-it-works' ? 'text-primary font-bold' : ''} `}>How it works</li>
          </Link>
        </ul>

        <UserButton />
    </div>
  )
}

export default Header