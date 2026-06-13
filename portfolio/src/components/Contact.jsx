import {
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";

export default function Contact() {
  return (
    <section
      id="connect"
      className="
        pt-0
        md:pt-4
        pb-24
        md:pb-28
        px-6
        text-white
      "
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <h2
          className="
            text-center
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-light
            mb-6
          "
        >
          Let's Connect
        </h2>

        <p
          className="
            text-center
            text-zinc-400
            text-lg
            max-w-3xl
            mx-auto
            leading-8
            mb-16
          "
        >
          I'm always interested in discussing backend systems,
          distributed architecture, full-stack development,
          interesting ideas, and new opportunities.
        </p>

        {/* Social Links */}

        <div
          className="
            grid
            md:grid-cols-3
            gap-5
            mb-16
          "
        >
          <a
            href="https://www.linkedin.com/in/ujjwaljhariya"
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              py-5
              text-zinc-300
              transition-all
              duration-300
              hover:border-zinc-500
              hover:bg-zinc-800
              hover:text-white
            "
          >
            <FaLinkedinIn size={18} />
            LinkedIn
            <FiExternalLink size={16} />
          </a>

          <a
            href="https://github.com/ujjwalJh/"
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              py-5
              text-zinc-300
              transition-all
              duration-300
              hover:border-zinc-500
              hover:bg-zinc-800
              hover:text-white
            "
          >
            <FaGithub size={18} />
            GitHub
            <FiExternalLink size={16} />
          </a>

          <a
            href="https://leetcode.com/u/compadre17/"
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              justify-center
              gap-3
              rounded-2xl
              border
              border-zinc-800
              bg-zinc-900/40
              py-5
              text-zinc-300
              transition-all
              duration-300
              hover:border-zinc-500
              hover:bg-zinc-800
              hover:text-white
            "
          >
            <SiLeetcode size={18} />
            LeetCode
            <FiExternalLink size={16} />
          </a>
        </div>

        {/* CTA */}

        <div className="flex justify-center mb-20">
          <a
            href="mailto:ujjwaljhariya2002@gmail.com"
            className="
              inline-flex
              items-center
              justify-center
              px-10
              py-4
              rounded-2xl
              bg-white
              text-black
              text-lg
              font-medium
              transition-all
              duration-300
              hover:bg-zinc-200
              hover:scale-[1.02]
            "
          >
            Have an Idea? Let's Talk 👋
          </a>
        </div>

        {/* Footer */}

        <div
          className="
            pt-12
            border-t
            border-zinc-900
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-6
          "
        >
          <div>
            <h3 className="text-2xl font-semibold">
              Ujjwal Jhariya
            </h3>

            <p className="text-zinc-500 mt-2">
              Full Stack Developer
            </p>
          </div>

          <a
            href="mailto:ujjwaljhariya2002@gmail.com"
            className="
              text-zinc-400
              hover:text-white
              transition-colors
            "
          >
            ujjwaljhariya2002@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}