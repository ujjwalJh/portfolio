import { useEffect, useState } from "react";
import {
  FaLinkedinIn,
  FaGithub,
  FaFilePdf,
} from "react-icons/fa";

import resumePdf from "../assets/Ujjwal_Jhariya_Resume_.pdf";

export default function SocialSidebar() {
  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById("connect");

    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsContactVisible(entry.isIntersecting);
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(contactSection);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop Sidebar */}

      <div className="hidden md:flex fixed left-0 top-[55%] -translate-y-1/2 flex-col z-50">
        {!isContactVisible && (
          <>
            <a
              href="https://www.linkedin.com/in/ujjwaljhariya"
              target="_blank"
              rel="noreferrer"
              className="
                w-12 h-12
                flex items-center justify-center
                border border-white/40
                bg-black/20
                backdrop-blur-sm
                text-white
                hover:bg-white
                hover:text-black
                hover:translate-x-1
                transition-all duration-300
              "
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://github.com/ujjwalJh"
              target="_blank"
              rel="noreferrer"
              className="
                w-12 h-12
                flex items-center justify-center
                border border-white/40
                border-t-0
                bg-black/20
                backdrop-blur-sm
                text-white
                hover:bg-white
                hover:text-black
                hover:translate-x-1
                transition-all duration-300
              "
            >
              <FaGithub size={18} />
            </a>
          </>
        )}

        <a
          href={resumePdf}
          download="Ujjwal_Jhariya_Resume.pdf"
          title="Download Resume"
          className={`
            w-12 h-12
            flex items-center justify-center
            border border-white/40
            ${
              !isContactVisible
                ? "border-t-0"
                : ""
            }
            bg-black/20
            backdrop-blur-sm
            text-white
            hover:bg-white
            hover:text-black
            hover:translate-x-1
            transition-all duration-300
          `}
        >
          <FaFilePdf size={18} />
        </a>
      </div>

      {/* Mobile Buttons */}

      <div className="md:hidden fixed bottom-5 left-5 flex gap-3 z-50">
        {!isContactVisible && (
          <>
            <a
              href="https://www.linkedin.com/in/ujjwaljhariya"
              target="_blank"
              rel="noreferrer"
              className="
                w-11 h-11
                rounded-full
                flex items-center justify-center
                bg-black/70
                backdrop-blur-md
                border border-white/30
                text-white
              "
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://github.com/ujjwalJh"
              target="_blank"
              rel="noreferrer"
              className="
                w-11 h-11
                rounded-full
                flex items-center justify-center
                bg-black/70
                backdrop-blur-md
                border border-white/30
                text-white
              "
            >
              <FaGithub size={18} />
            </a>
          </>
        )}

        <a
          href={resumePdf}
          download="Ujjwal_Jhariya_Resume.pdf"
          className="
            w-11 h-11
            rounded-full
            flex items-center justify-center
            bg-black/70
            backdrop-blur-md
            border border-white/30
            text-white
          "
        >
          <FaFilePdf size={18} />
        </a>
      </div>
    </>
  );
}