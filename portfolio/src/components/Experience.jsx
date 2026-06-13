import { useRef, useState } from "react";

export default function Experience() {
  const [showAchievements, setShowAchievements] = useState(false);
  const cardRef = useRef(null);

  const technologies = [
    {
      name: "Java",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    },
    {
      name: "Spring Boot",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
    },
    {
      name: "React",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "PostgreSQL",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    },
    {
      name: "Redis",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    },
    {
      name: "Git",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "Docker",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    },
  ];

  const achievements = [
    "Delivered full-stack features across enterprise platforms serving 20K+ users.",
    "Built 80+ reusable React components used across multiple business-critical applications.",
    "Designed and developed 5+ scalable Spring Boot APIs.",
    "Shipped 8 production features across multiple agile sprints.",
    "Improved reliability and maintainability of critical modules.",
    "Reduced perceived file download times through API workflow optimizations.",
    "Contributed to zero critical production incidents over 7 months.",
  ];

  const handleShowAchievements = () => {
    setShowAchievements(true);

    setTimeout(() => {
      cardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 55);
  };

  const handleShowImpact = () => {
    setShowAchievements(false);

    setTimeout(() => {
      cardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  return (
    <section
      id="experience"
      className="text-white py-16 md:py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="
            text-center
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-normal
            mb-14
          "
        >
          Experience
        </h2>

        <div ref={cardRef} className="py-2">
          {!showAchievements ? (
            <div className="space-y-10">
              {/* Company / Role / Duration */}

              <div className="grid md:grid-cols-3 gap-10">
                <div>
                  <p className="text-zinc-500 font-mono mb-3">
                    &gt; company
                  </p>

                  <h3
                    className="
                      text-2xl
                      md:text-3xl
                      font-semibold
                      tracking-tight
                      text-white
                      drop-shadow-[0_0_18px_rgba(255,255,255,0.45)]
                    "
                  >
                    Tata Consultancy Services
                  </h3>
                </div>

                <div>
                  <p className="text-zinc-500 font-mono mb-3">
                    &gt; role
                  </p>

                  <h4
                    className="
                      text-xl
                      md:text-2xl
                      text-zinc-100
                      font-semibold
                      drop-shadow-[0_0_14px_rgba(255,255,255,0.4)]
                    "
                  >
                    Software Developer
                  </h4>
                </div>

                <div>
                  <p className="text-zinc-500 font-mono mb-3">
                    &gt; duration
                  </p>

                  <h4
                    className="
                      text-xl
                      md:text-2xl
                      text-zinc-100
                      font-semibold
                      drop-shadow-[0_0_14px_rgba(255,255,255,0.4)]
                    "
                  >
                    Feb 2025 — Present
                  </h4>
                </div>
              </div>

              {/* Impact */}

              <div>
                <p className="text-zinc-500 font-mono mb-5">
                  &gt; impact
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {[
                    ["20K+", "Users Served"],
                    ["80+", "React Components Built"],
                    ["8", "Features Shipped"],
                    ["5+", "APIs Developed"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="
                        rounded-2xl
                        border
                        border-zinc-800
                        bg-zinc-900/40
                        p-5
                        transition-all
                        duration-300
                        hover:border-zinc-400
                        hover:bg-zinc-900/70
                      "
                    >
                      <p
                        className="
                          text-4xl
                          md:text-5xl
                          font-extrabold
                          tracking-tight
                          text-white
                        "
                      >
                        {value}
                      </p>

                      <p
                        className="
                          text-base
                          text-zinc-300
                          font-medium
                          mt-2
                        "
                      >
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}

              <div>
                <p className="text-zinc-500 font-mono mb-5">
                  &gt; tech stack
                </p>

                <div className="flex flex-wrap gap-3">
                  {technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className="
                        flex
                        items-center
                        gap-3
                        px-4
                        py-2
                        rounded-full
                        border
                        border-zinc-700
                        bg-zinc-900
                        text-gray-300
                        transition-all
                        duration-300
                        hover:bg-zinc-800
                        hover:border-zinc-400
                      "
                    >
                      <img
                        src={tech.logo}
                        alt={tech.name}
                        className="w-5 h-5 object-contain"
                      />

                      <span className="text-sm font-medium">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleShowAchievements}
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
                Achievements
              </button>
            </div>
          ) : (
            <div>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                <h3 className="text-3xl md:text-4xl font-light">
                  Achievements
                </h3>

                <button
                  onClick={handleShowImpact}
                  className="
                    w-fit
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
                  Back
                </button>
              </div>

              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement}
                    className="
                      flex
                      items-start
                      gap-4
                      p-5
                      rounded-2xl
                      border
                      border-zinc-800
                      bg-zinc-900/40
                      transition-all
                      duration-300
                      hover:border-zinc-400
                      hover:bg-zinc-800
                    "
                  >
                    <span className="text-zinc-400 mt-0.5">
                      ✓
                    </span>

                    <span className="text-gray-300 leading-7 font-medium">
                      {achievement}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}