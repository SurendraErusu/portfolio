// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import Image from 'next/image';
import { BiLogoLinkedin } from "react-icons/bi";
import { IoLogoGithub } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import { CiLocationOn } from "react-icons/ci";
import { SiLeetcode } from "react-icons/si";  
import ContactForm from './contact-form';

function ContactSection() {
  return (
    <div
      id="contact"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b] text-white"
    >
      {/* Background Gradient Line */}
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />

      {/* Top Gradient Divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      {/* Section Title */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#2F2F2F]"></span>
          <span className="bg-[#2F2F2F] w-fit text-amber p-2 px-5 text-xl rounded-md">
            CONTACT
          </span>
          <span className="w-24 h-[2px] bg-[#2F2F2F]"></span>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Contact Form */}
        <ContactForm />

        {/* Contact Info */}
        <div className="lg:w-3/4">
          <div className="flex flex-col gap-5 lg:gap-9">
            {/* Email */}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <MdAlternateEmail
                className="bg-[#58504A] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-white cursor-pointer"
                size={36}
              />
              <span className="text-[#046a38] dark:text-[#16f2b3] text-xl font-bold">
                {personalData.email}
              </span>
            </p>

            {/* Address */}
            <p className="text-sm md:text-xl flex items-center gap-3">
              <CiLocationOn
                className="bg-[#BF211E] p-2 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-white cursor-pointer"
                size={36}
              />
              <span className="text-[#046a38] dark:text-[#16f2b3] text-xl font-bold">
                {personalData.address}
              </span>
            </p>
          </div>

          {/* Social Links */}
          <div className="mt-8 lg:mt-16 flex items-center gap-5 lg:gap-10">
            {/* GitHub */}
            {personalData.github && (
              <Link target="_blank" href={personalData.github}>
                <IoLogoGithub
                  className="bg-[#171515] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-white cursor-pointer"
                  size={48}
                />
              </Link>
            )}

            {/* LinkedIn */}
            {personalData.linkedIn && (
              <Link target="_blank" href={personalData.linkedIn}>
                <BiLogoLinkedin
                  className="bg-[#0a66c2] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-white cursor-pointer"
                  size={48}
                />
              </Link>
            )}

            {/* LeetCode */}
            {personalData.leetcode && (
              <Link target="_blank" href={personalData.leetcode}>
                <SiLeetcode
                  className="bg-[#FFA116] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-white cursor-pointer"
                  size={48}
                />
              </Link>
            )}
          </div>
        </div>
      </div>    
    </div>
  );
}

export default ContactSection;
