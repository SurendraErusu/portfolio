// @flow strict
import Image from "next/image";

function AwardsSection() {
  return (
    <div
      id="awards"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b] bg-transparent"
    >
      {/* ✅ Removed grid background (no section.svg) */}

      {/* Horizontal Gradient Divider */}
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      {/* Section Title */}
      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#2F2F2F]"></span>
          <span className="bg-[#2F2F2F] w-fit text-white p-2 px-5 text-xl rounded-md">
            ACHIEVEMENTS
          </span>
          <span className="w-24 h-[2px] bg-[#2F2F2F]"></span>
        </div>
      </div>

      {/* Awards Content */}
      <div className="py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          
          {/* Left Side - Award Description */}
          <div className="order-2 lg:order-1 text-black dark:text-gray-300">
            <p className="font-bold mb-5 text-[#046a38] text-xl uppercase">
            Professional Milestone
            </p>
            <p className="text-justify text-sm lg:text-lg mb-4">
              I was honored with the{" "}
              <strong>“Rise Award – Infosys”</strong> for my exceptional
              contribution to Apple’s <strong>EasyPay project</strong>. This
              award recognized my commitment to improving API performance,
              optimizing backend services, and delivering high-impact technical
              solutions.
            </p>
            <p className="text-justify text-sm lg:text-lg">
              This recognition reinforced my belief in continuous innovation and
              the value of teamwork in achieving excellence.
            </p>
          </div>

          {/* Right Side - Award Image */}
          <div className="flex justify-center order-1 lg:order-2">
            <Image
              src="/awards/infosys-rise-award.png"
              alt="Infosys Rise Award"
              width={650}
              height={500}
              className="rounded-lg transition-all duration-700 hover:scale-105 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AwardsSection;
