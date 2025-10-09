// @flow strict
import Link from 'next/link';

function Footer() {
  return (
    <div className="relative border-t bg-[#2F2F2F] dark:bg-gray-900 border-[#353951] dark:border-gray-700 text-white dark:text-gray-300">
      <div className="mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] py-6 lg:py-10">
        <div className="flex justify-center -z-40">
          <div className="absolute top-0 h-[1px] w-1/2 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <p className="text-sm">
            © Developer Portfolio by{" "}
            <Link
              target="_blank"
              href="https://www.linkedin.com/in/surendrareddyerusu/"
              className="text-[#16f2b3] hover:underline"
            >
              Surendra Reddy Erusu
            </Link>
          </p>

          {/* Resume Link */}
          <div className="flex items-center gap-5">
            <Link
              target="_blank"
              href="/Erusu_Surendra.pdf" // ✅ place your resume inside /public
              className="flex items-center gap-2 uppercase hover:text-[#16f2b3] transition-colors duration-300"
            >
              <span>Resume</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
