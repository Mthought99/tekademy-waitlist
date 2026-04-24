'use client';

import { useState } from 'react';
import svgPaths from '../imports/logoIcon.svg';

function MessageLight() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Message_light">
      <div className="absolute bottom-1/4 left-[16.67%] right-[16.67%] rounded-[2px] top-1/4">
        <div aria-hidden="true" className="absolute border-[#8f8f8f] border-[1.5px] border-solid inset-[-0.75px] pointer-events-none rounded-[2.75px]" />
      </div>
      <div className="absolute inset-[37.5%_16.67%_45.83%_16.67%]">
        <div className="absolute inset-[-13.42%_-1.68%_-10.28%_-1.68%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.6708 6.18475">
            <path d={svgPaths.p3b7c2840} id="Vector 3" stroke="#8F8F8F" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      console.log('Email submitted:', email);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <div className="bg-[#001012] relative size-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Logo */}
      <div className="absolute top-[60px] flex items-center gap-2">
        <div className="relative w-[40px] h-[46px]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40.0269 46">
            <path
              clipRule="evenodd"
              d={svgPaths.p1a3d9000}
              fill="#89B809"
              fillRule="evenodd"
            />
          </svg>
        </div>
        <h1 className="font-['Grift',sans-serif] font-bold text-[30.464px] text-white">
          Tekademy
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center gap-[56px] max-w-[798px] w-full px-4">
        {/* Headline */}
        <div className="flex flex-col gap-[20px] items-center text-center">
          <h2 className="font-['Inter',sans-serif] font-bold text-[72px] text-white tracking-[-3.6px] leading-[72px]">
            <span>Start Your </span>
            <span className="text-[#a8d727]">Tech</span>
            <span> </span>
            <span className="text-[#a8d727]">Journey</span>
            <span> The Right Way.</span>
          </h2>
          <p className="font-['Inter',sans-serif] font-light text-[20.18px] text-[rgba(255,255,255,0.7)] tracking-[-0.37px] leading-[28px]">
            Tekademy is here to guide you step by step from where you are now to<br />
            where you want to be. Get early access
          </p>
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="flex gap-[11px] items-center w-full max-w-[654px]">
          <div className="bg-[#001012] flex-1 h-[48px] relative rounded-[8px] border border-[#a8d727]">
            <div className="flex items-center h-full">
              <div className="flex items-center justify-center p-[14px] size-[48px] rounded-l-[6px]">
                <MessageLight />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your email"
                className="bg-transparent flex-1 h-full px-4 text-white font-['Inter',sans-serif] font-normal text-[15.125px] outline-none placeholder:text-[#8f8f8f]"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#a8d727] h-[48px] px-[25px] rounded-[6px] font-['Inter',sans-serif] font-normal text-[16px] text-[#0a3033] whitespace-nowrap hover:bg-[#95c320] transition-colors"
          >
            {submitted ? 'Thank you!' : 'Join the Waitlist'}
          </button>
        </form>
      </div>

      {/* Footer */}
      <div className="absolute bottom-[60px] font-['Inter',sans-serif] font-light text-[20.18px] text-[rgba(255,255,255,0.7)] tracking-[-0.37px] leading-[28px]">
        A Product of Karisit Digital
      </div>
    </div>
  );
}