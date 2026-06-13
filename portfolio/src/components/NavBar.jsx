import { useState } from "react";
import { Menu, X } from "lucide-react";
import profileImg from "../assets/profile_pic.png";

export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);

const navItems = [
{ label: "About", href: "#about" },
{ label: "Experience", href: "#experience" },
{ label: "Projects", href: "#projects" },
{ label: "Connect", href: "#connect" },
];

return ( <nav className="absolute top-0 left-0 w-full z-50"> <div className="max-w-[1600px] mx-auto px-6 md:px-8 lg:px-16"> <div className="h-24 flex items-center justify-between"> <a
         href="#home"
         className="flex items-center gap-4 shrink-0"
       > <img
           src={profileImg}
           alt="Ujjwal Jhariya"
           className="w-12 h-12 rounded-full object-cover"
         />
        <span
          className="
            text-white
            text-lg
            md:text-xl
            lg:text-2xl
            font-semibold
            tracking-[0.08em]
            whitespace-nowrap
          "
        >
          UJJWAL JHARIYA
        </span>
      </a>

      <div className="hidden md:flex items-center gap-8 lg:gap-10 xl:gap-14 ml-auto">
        {navItems.slice(0, 3).map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="
              text-white
              text-base
              lg:text-lg
              font-light
              tracking-wide
              hover:opacity-70
              transition-all
              duration-300
            "
          >
            {item.label}
          </a>
        ))}

        <a
          href="#connect"
          className="
            px-6
            py-3
            rounded-2xl
            bg-white
            text-black
            font-medium
            hover:bg-gray-200
            transition-all
            duration-300
          "
        >
          Connect
        </a>
      </div>

      <button
        className="md:hidden text-white"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </div>
  </div>

  <div
    className={`md:hidden overflow-hidden transition-all duration-300 ${
      isOpen ? "max-h-[500px]" : "max-h-0"
    }`}
  >
    <div className="bg-black/95 backdrop-blur-md border-t border-white/10">
      {navItems.slice(0, 3).map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={() => setIsOpen(false)}
          className="
            block
            py-4
            text-center
            text-white
            text-lg
            hover:bg-white/10
            transition-all
          "
        >
          {item.label}
        </a>
      ))}

      <div className="px-6 py-5">
        <a
          href="#connect"
          onClick={() => setIsOpen(false)}
          className="
            block
            text-center
            py-3
            rounded-xl
            bg-white
            text-black
            font-medium
          "
        >
          Connect
        </a>
      </div>
    </div>
  </div>
</nav>


);
}
