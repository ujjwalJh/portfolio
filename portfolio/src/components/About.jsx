import profileImage from "../assets/profile_pic.png";
import { MapPin, Rocket, Handshake } from "lucide-react";

export default function About() {
  const aboutItems = [
    {
      title: "Who I Am",
      content:
        "I'm Ujjwal, a full stack developer who enjoys building software that solves real-world problems. For me, programming is more than writing code—it's about understanding challenges, breaking them down into smaller pieces, and creating solutions that are both practical and efficient.",
    },
    {
      title: "What I Build",
      content:
        "I enjoy working across the entire development process—from designing responsive interfaces to building scalable backend systems. Whether it's creating a seamless user experience, improving performance, or architecting reliable APIs, I'm driven by the challenge of turning complex ideas into intuitive products.",
    },
    {
      title: "Beyond Coding",
      content:
        "Outside of development, you'll often find me solving algorithmic problems, exploring emerging technologies, and working on side projects that push my skills further. I'm constantly learning, experimenting, and looking for opportunities to grow as both a developer and a problem solver.",
    },
  ];

  return (
    <section
      id="about"
      className="
        text-white
        pt-20
        md:pt-24
        pb-8
        px-6
        scroll-mt-16
        md:scroll-mt-24
      "
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="
            text-center
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-light
            mb-16
            md:mb-20
          "
        >
          About Me
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div className="relative order-2 lg:order-1">
            <div className="absolute left-4 top-4 bottom-4 w-px bg-zinc-800"></div>

            <div className="space-y-8">
              {aboutItems.map((item, index) => (
                <div key={index} className="relative pl-14">
                  <div
                    className="
                      absolute
                      left-0
                      top-2
                      w-8
                      h-8
                      rounded-full
                      border
                      border-zinc-700
                      bg-black
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <div className="w-2 h-2 rounded-full bg-zinc-400"></div>
                  </div>

                  <div
                    className="
                      group
                      rounded-3xl
                      border
                      border-zinc-800
                      bg-black
                      p-6
                      md:p-8
                      transition-all
                      duration-300
                      hover:bg-zinc-900
                      hover:border-zinc-600
                      hover:-translate-y-2
                      hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)]
                    "
                  >
                    <h3 className="text-xl md:text-2xl font-light mb-4">
                      {item.title}
                    </h3>

                    <p
                      className="
                        text-gray-400
                        text-base
                        md:text-lg
                        leading-8
                        md:leading-9
                        transition-all
                        duration-300
                        group-hover:text-gray-200
                      "
                    >
                      {item.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="max-w-lg mx-auto lg:ml-auto">
              <img
                src={profileImage}
                alt="Ujjwal Jhariya"
                className="
                  w-full
                  rounded-[2rem]
                  object-cover
                  shadow-2xl
                "
              />

              <div
                className="
                  mt-8
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-zinc-900/40
                  backdrop-blur-md
                  p-6
                  transition-all
                  duration-300
                  hover:border-zinc-600
                "
              >
                <h3 className="text-xl font-light mb-6">
                  Coding Snapshot
                </h3>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-3xl font-semibold text-white">
                      450+
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      LeetCode Problems
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-semibold text-white">
                      1600+
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      LeetCode Rating
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-semibold text-white">
                      1100+
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Codeforces Rating
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-semibold text-white">
                      1Y 3M
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      Work Experience
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="
                  mt-6
                  rounded-3xl
                  border
                  border-zinc-800
                  bg-zinc-900/40
                  backdrop-blur-md
                  p-6
                  transition-all
                  duration-300
                  hover:border-zinc-600
                "
              >
                <h3 className="text-xl font-light mb-6">
                  Currently
                </h3>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div
                      className="
                        h-10
                        w-10
                        rounded-xl
                        border
                        border-zinc-700
                        bg-zinc-800
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <MapPin size={18} />
                    </div>

                    <span className="text-gray-300">
                      Based in India
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className="
                        h-10
                        w-10
                        rounded-xl
                        border
                        border-zinc-700
                        bg-zinc-800
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Rocket size={18} />
                    </div>

                    <span className="text-gray-300">
                      Open to Opportunities
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div
                      className="
                        h-10
                        w-10
                        rounded-xl
                        border
                        border-zinc-700
                        bg-zinc-800
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <Handshake size={18} />
                    </div>

                    <span className="text-gray-300">
                      Available for Collaboration
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}