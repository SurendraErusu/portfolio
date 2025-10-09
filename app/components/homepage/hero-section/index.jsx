"use client";
/* eslint-disable react/no-unescaped-entities */
// @flow strict

import { useEffect, useState } from "react";
import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import Link from "next/link";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdDownload } from "react-icons/md";
import { RiContactsFill } from "react-icons/ri";
import { SiLeetcode } from "react-icons/si";

function HeroSection() {
  // ✨ Typing Animation State
  const fullText = `"Actively looking for Full-Time Opportunities"`;
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 75); // typing speed (ms)
      return () => clearTimeout(timer);
    }
  }, [index, fullText]);

  return (
    <section className="relative flex flex-col items-center justify-between py-4 lg:py-12">
      {/* Background */}
      <Image
        src="/hero.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute -top-[98px] -z-10"
      />

      <div className="grid grid-cols-1 items-start lg:grid-cols-2 lg:gap-12 gap-y-8">
        {/* LEFT SIDE */}
        <div className="order-2 lg:order-1 flex flex-col items-start justify-center p-2 pb-20 md:pb-10 lg:pt-10">
          <h1 className="text-4xl font-bold leading-10 text-black dark:text-white md:font-extrabold lg:text-[2.6rem] lg:leading-[3.5rem]">
            Hey there, <br />
            I am{" "}
            <span className="text-[#054bad] dark:text-[#16f2b3]">
              {personalData.name}.
            </span>
            <br />
            {`I `}
            <span className="text-[#008080] dark:text-[#38bdf8]">
              {personalData.designation}.
            </span>
          </h1>

          {/* SOCIAL ICONS */}
          <div className="my-12 flex items-center gap-5">
            <Link
              href={personalData.linkedIn}
              target="_blank"
              className="transition-all text-[#0a66c2] hover:scale-125 duration-300"
            >
              <BsLinkedin size={30} />
            </Link>
            <Link
              href={personalData.github}
              target="_blank"
              className="transition-all text-[#171515] dark:text-white hover:scale-125 duration-300"
            >
              <BsGithub size={30} />
            </Link>
            <Link
              href={personalData.leetcode}
              target="_blank"
              className="transition-all text-[#FFA116] hover:scale-125 duration-300"
            >
              <SiLeetcode size={30} />
            </Link>
          </div>

          {/* BUTTONS */}
          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className="bg-gradient-to-r to-pink-500 from-violet-600 p-[1px] rounded-full transition-all duration-300 hover:from-pink-500 hover:to-violet-600"
            >
              <button className="px-3 text-xs md:px-8 py-3 md:py-4 bg-[#054bad] dark:bg-[#16f2b3] rounded-full border-none text-center md:text-sm font-medium uppercase tracking-wider text-white transition-all duration-200 ease-out md:font-semibold flex items-center gap-1 hover:gap-3">
                <span>Contact me</span>
                <RiContactsFill size={16} />
              </button>
            </Link>

            <Link
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-[#008080] dark:bg-[#38bdf8] px-3 md:px-8 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white transition-all duration-200 ease-out md:font-semibold"
              role="button"
              target="_blank"
              href={personalData.resume}
            >
              <span>Get Resume</span>
              <MdDownload size={16} />
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE — Creative Code Card */}
        <div className="order-1 lg:order-2 bg-[#2F2F2F] dark:bg-gray-900 border-[#1b2c68a0] relative rounded-lg">
          {/* Top gradient lines */}
          <div className="flex flex-row">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500 to-violet-600"></div>
            <div className="h-[1px] w-full bg-gradient-to-r from-violet-600 to-transparent"></div>
          </div>

          {/* Code window dots */}
          <div className="px-4 lg:px-8 py-5">
            <div className="flex flex-row space-x-2">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-orange-400"></div>
              <div className="h-3 w-3 rounded-full bg-[#23950A]"></div>
            </div>
          </div>

          {/* Code content */}
          <div className="overflow-hidden border-t-[2px] border-indigo-900 px-4 lg:px-8 py-4 lg:py-8">
            <code className="font-mono text-xs md:text-sm lg:text-base text-gray-800 dark:text-gray-200">
              {/* Code object */}
              <div>
                <span className="mr-2 text-pink-500">const</span>
                <span className="mr-2 text-white">Coder</span>
                <span className="mr-2 text-pink-500">=</span>
                <span className="text-gray-400">{`{`}</span>
              </div>

              <div className="ml-4 lg:ml-8 text-white">
                name: <span className="text-amber-300">&apos;Surendra Reddy Erusu&apos;</span>,
              </div>

              <div className="ml-4 lg:ml-8 text-white">
                title: <span className="text-amber-300">&apos;Software Engineer&apos;</span>,
              </div>

              <div className="ml-4 lg:ml-8 text-white">stack: {"{"}</div>

              <div className="ml-8 lg:ml-16 text-white">
                backend: <span className="text-amber-300">[&apos;Java&apos;, &apos;Spring Boot&apos;, &apos;PostgreSQL&apos;]</span>,
              </div>
              <div className="ml-8 lg:ml-16 text-white">
                frontend: <span className="text-amber-300">[&apos;React.js&apos;, &apos;TypeScript&apos;, &apos;HTML5&apos;, &apos;CSS3&apos;]</span>,
              </div>
              <div className="ml-8 lg:ml-16 text-white">
                mobile: <span className="text-amber-300">[&apos;Swift&apos;, &apos;SwiftUI&apos;]</span>,
              </div>
              <div className="ml-8 lg:ml-16 text-white">
                devops: <span className="text-amber-300">[&apos;Docker&apos;, &apos;Kubernetes&apos;, &apos;AWS&apos;, &apos;CI/CD&apos;]</span>,
              </div>
              <div className="ml-8 lg:ml-16 text-white">
                motto:{" "}
                <span className="text-amber-300">
                  &apos;Clean code ✨, scalable systems ⚙️, continuous learning 📚&apos;
                </span>,
              </div>

              <div className="ml-4 lg:ml-8 text-green-400">hireable() {"{"}</div>
              <div className="ml-8 lg:ml-16 text-orange-400">
                return <span className="text-gray-400">Object.values(this.stack).flat().length &gt; 10;</span>
              </div>
              <div className="ml-4 lg:ml-8 text-gray-400">{"}"}</div>
              <div className="text-gray-400">{"};"}</div>

              {/* ✨ Animated console.log */}
              <div className="mt-2">
                <span className="text-pink-500">console</span>
                <span className="text-gray-400">.</span>
                <span className="text-cyan-400">log</span>
                <span className="text-gray-400">{`(`}</span>
                <span className="text-amber-300">{displayText}</span>
                <span className="text-gray-400">{`)`}</span>
                <span className="animate-pulse text-white">|</span>
              </div>
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
