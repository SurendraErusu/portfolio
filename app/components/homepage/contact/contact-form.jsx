"use client";
import { useState } from "react";
import emailjs from "emailjs-com";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.name || !userInput.email || !userInput.message) {
      toast.error("All fields are required!");
      return;
    }

    try {
      setIsLoading(true);

      // Send email via EmailJS
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          name: userInput.name,
          email: userInput.email,
          message: userInput.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!");
      setUserInput({ name: "", email: "", message: "" }); // Reset fields
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <p className="font-medium mb-5 text-[#046a38] text-3xl font-bold leading-10">
        Contact Me
      </p>
      <div className="max-w-3xl bg-[#2F2F2F] rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <form onSubmit={handleSendMail} className="flex flex-col gap-4">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-base text-white"> Name: *</label>
            <input
              className="bg-white w-full border rounded-md px-3 py-2 text-black"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={userInput.name}
              onChange={(e) =>
                setUserInput({ ...userInput, name: e.target.value })
              }
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-base text-white"> Email: *</label>
            <input
              className="bg-white w-full border rounded-md px-3 py-2 text-black"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={userInput.email}
              onChange={(e) =>
                setUserInput({ ...userInput, email: e.target.value })
              }
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="text-base text-white"> Message: *</label>
            <textarea
              className="bg-white w-full border rounded-md px-3 py-2 text-black"
              name="message"
              rows="4"
              placeholder="Enter your message"
              value={userInput.message}
              onChange={(e) =>
                setUserInput({ ...userInput, message: e.target.value })
              }
            />
          </div>

          {/* Submit Button */}
          <div className="flex flex-col items-center gap-3">
            <button
              type="submit"
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-[#046a38] px-5 md:px-12 py-2.5 text-white font-medium uppercase tracking-wider transition-all duration-200 ease-out"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Sending Message...</span>
              ) : (
                <span className="flex items-center gap-1">
                  Send Message <TbMailForward size={20} />
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
