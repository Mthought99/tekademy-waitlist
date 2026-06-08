"use client";
import { useState } from "react";
import { MessageLight } from "@/components/ui/MessageLight";
import { toast } from "sonner";
import svgPaths from "../imports/svg-nnro62bv6a";

export default function App() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | null>(
    null,
  );

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email) {
      setMessageType("error");
      setMessage("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessageType("error");
      setMessage("Please enter a valid email");
      return;
    }

    setIsLoading(true);

    try {
      // setMessageType("success");
      setMessage("");
      setEmail("");
      const res = await fetch("/api/email", {
        method: "POST",
        body: JSON.stringify({ email: email }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      if (!res.ok) {
        console.log("BAD RESPONSE", res.status);
        toast.error(data.error);
      } else {
        if (typeof window !== "undefined") {
          const confettiModule = await import("canvas-confetti");
          const confetti = confettiModule.default ?? confettiModule;
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
        toast.success( data.message )
      }
    } catch (error) {
      setMessageType("error");
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#001012] relative size-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-[30px] md:top-[60px] flex items-center gap-2">
        <div className="relative w-[32px] md:w-[40px] h-[37px] md:h-[46px]">
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 40.0269 46"
          >
            <path
              clipRule="evenodd"
              d={svgPaths.p1a3d9000}
              fill="#89B809"
              fillRule="evenodd"
            />
          </svg>
        </div>
        <h1 className="font-['Grift',sans-serif] font-bold text-[20px] md:text-[30.464px] text-white">
          Tekademy
        </h1>
      </div>

      <div className="flex flex-col items-center gap-[32px] md:gap-[56px] max-w-[798px] w-full px-4">
        <div className="flex flex-col gap-[16px] md:gap-[20px] items-center text-center mt-[40px] md:mt-0">
          <h2 className="font-['Inter',sans-serif] font-bold text-[36px] md:text-[72px] text-white tracking-[-1.8px] md:tracking-[-3.6px] leading-[42px] md:leading-[72px]">
            <span>Start Your </span>
            <span className="text-[#a8d727]">Tech</span>
            <span> </span>
            <span className="text-[#a8d727]">Journey</span>
            <span> The Right Way.</span>
          </h2>
          <p className="font-['Inter',sans-serif] font-light text-[14px] md:text-[20.18px] text-[rgba(255,255,255,0.7)] tracking-[-0.25px] md:tracking-[-0.37px] leading-[20px] md:leading-[28px]">
            Tekademy is here to guide you step by step from where you are now to
            where you want to be. Get early access
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-[11px] items-center w-full max-w-[654px]"
        >
          <div className="bg-[#001012] flex-1 h-[48px] relative rounded-[8px] border border-[#a8d727] w-full">
            <div className="flex items-center h-full">
              <div className="flex items-center justify-center p-[14px] size-[48px] rounded-l-[6px]">
                <MessageLight />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email"
                disabled={isLoading}
                className="bg-transparent flex-1 h-full px-4 text-white font-['Inter',sans-serif] font-normal text-[14px] md:text-[15.125px] outline-none placeholder:text-[#8f8f8f]"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#a8d727] h-[48px] px-[25px] rounded-[6px] font-['Inter',sans-serif] font-normal text-[14px] md:text-[16px] text-[#0a3033] whitespace-nowrap hover:bg-[#95c320] transition-colors w-full md:w-auto"
          >
            {isLoading ? "Joining..." : "Join the Waitlist"}
          </button>
        </form>
      </div>
      {message && (
        <p
          className={`text-sm font-medium mt-5 px-4 text-center ${
            messageType === "success" ? "text-white" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <div className="absolute bottom-[40px] md:bottom-[60px] font-['Inter',sans-serif] font-light text-[12px] md:text-[20.18px] text-[rgba(255,255,255,0.7)] tracking-[-0.25px] md:tracking-[-0.37px] leading-[18px] md:leading-[28px] px-4 text-center">
        A Product of Karisit Digital
      </div>
    </div>
  );
}
