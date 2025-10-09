// @flow strict
"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BsSun, BsMoon } from "react-icons/bs";

function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // ✅ Ensure hydration safety
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        {/* Left side - Name */}
        <div className="flex flex-shrink-0 items-center">
          <Link
            href="/"
            className="text-[#3F926B] dark:text-[#16f2b3] text-3xl font-bold"
          >
            
          </Link>
        </div>

        {/* Center - Menu */}
        <ul
          className="mt-4 flex h-screen max-h-0 w-full flex-col items-start text-md opacity-0 
          md:mt-0 md:h-auto md:max-h-screen md:w-auto md:flex-row md:space-x-4 md:border-0 md:opacity-100"
          id="navbar-default"
        >
          <li>
            <Link href="/#about" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                ABOUT
              </div>
            </Link>
          </li>
          <li>
            <Link href="/#experience" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                EXPERIENCE
              </div>
            </Link>
          </li>
          <li>
            <Link href="/#skills" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                SKILLS
              </div>
            </Link>
          </li>
          <li>
            <Link href="/#projects" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                PROJECTS
              </div>
            </Link>
          </li>

          

          <li>
            <Link href="/#education" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                EDUCATION
              </div>
            </Link>
          </li>

          {/* ✅ New Awards Section */}
          <li>
            <Link href="/#awards" className="block px-4 py-2">
              <div className="text-md font-bold text-[#054bad] dark:text-[#16f2b3] transition-colors duration-300 hover:text-green-600">
                ACHIEVEMENTS
              </div>
            </Link>
          </li>
        </ul>

        {/* Right side - Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="ml-6 p-2 rounded-full border border-gray-400 dark:border-gray-600 hover:scale-110 transition-all"
          aria-label="Toggle Dark Mode"
        >
          {theme === "dark" ? (
            <BsSun className="text-yellow-400" size={22} />
          ) : (
            <BsMoon className="text-gray-700" size={22} />
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
