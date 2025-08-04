'use client'
import { SignIn } from "@clerk/nextjs"
import { neobrutalism } from "@clerk/themes"
import Image from "next/image"

 

export default function LandingPage() {
    return (
        <main className="flex items-center p-15 gap-30 animate-fade-in max-md:flex-col">
        
        <section className="flex flex-col items-center ">
            
            <Image
            src='/logo.svg'
            width={200}
            height={200}
            alt="Logo"
            />

             {/* Main Heading */}
            <h1 className="text-2xl font-bold lg:text-3xl">
            Your time, perfectly planned
            </h1>

            {/* Subheading */}
            <p className="font-extralight">
            Join millions of professionals who easily book meetings with this scheduling tool
            </p>

             
            <Image
            src='/planning.svg'
            width={300}
            height={300}
            alt="Logo"
            />
        </section>

        
        <div className="mt-3 p-3">
            <SignIn
            routing="hash" // Keeps sign-in UI on the same page using hash-based routing
            appearance={{
                baseTheme: neobrutalism, // Applies the neobrutalism theme style to the sign-in UI
            }}
            />
        </div>

        </main>

    )
}