import { useState } from "react";
import { X } from "lucide-react";

import liveDocsImg from "../assets/livedocs.png";
import jobQueueImg from "../assets/jobqueue.png";

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);

  const projects = [
    {
      title: "LiveDocs",
      subtitle: "Real-Time Collaborative Editor",
      image: liveDocsImg,
      github: "https://github.com/ujjwalJh/CollaborationTool",

      description:
        "A real-time collaborative document editor supporting multiple synchronization strategies over WebSockets. Built with Spring Boot, React, PostgreSQL and Redis, the platform provides workspace-level authorization, presence tracking and scalable event distribution for concurrent collaboration.",

      metrics: [
        "3 Sync Modes",
        "JWT Security",
        "Redis Presence",
        "Dockerized",
      ],

      stack: [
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
          name: "Docker",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        },
      ],
    },

    {
      title: "JobQueue",
      subtitle: "Distributed Background Processing System",
      image: jobQueueImg,
      github: "https://github.com/ujjwalJh/JobQueue",

      description:
        "A distributed job processing system inspired by production-grade task queues. Supports durable execution, retry policies, worker coordination and fault-tolerant job processing using Redis and PostgreSQL.",

      metrics: [
        "6 APIs",
        "At-Least-Once Delivery",
        "Retry Logic",
        "Concurrent Workers",
      ],

      stack: [
        {
          name: "Java",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        },
        {
          name: "Spring Boot",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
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
          name: "Docker",
          logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        },
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="pt-8 pb-24 md:pb-28 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          className="
            text-center
            text-4xl
            md:text-5xl
            lg:text-6xl
            font-light
            mb-14
          "
        >
          Projects
        </h2>

        <div className="space-y-28">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="
                grid
                lg:grid-cols-2
                gap-12
                lg:gap-20
                items-center
              "
            >
              {/* IMAGE */}

              <div
                className={
                  index % 2 !== 0
                    ? "lg:order-2"
                    : ""
                }
              >
                <div
                  className="
                    rounded-3xl
                    overflow-hidden
                    border
                    border-zinc-800
                    bg-zinc-900/30
                    transition-all
                    duration-500
                    hover:border-zinc-600
                    hover:-translate-y-2
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      px-5
                      py-4
                      border-b
                      border-zinc-800
                    "
                  >
                    <div className="w-3 h-3 rounded-full bg-zinc-600"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-600"></div>
                    <div className="w-3 h-3 rounded-full bg-zinc-600"></div>
                  </div>

                  <img
                    src={project.image}
                    alt={project.title}
                    onClick={() =>
                      setSelectedImage(project.image)
                    }
                    className="
                      w-full
                      object-cover
                      cursor-pointer
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                    "
                  />
                </div>
              </div>

              {/* CONTENT */}

              <div
                className={
                  index % 2 !== 0
                    ? "lg:order-1"
                    : ""
                }
              >
                <p
                  className="
                    text-zinc-500
                    font-mono
                    mb-3
                  "
                >
                  Project
                </p>

                <h3
                  className="
                    text-3xl
                    md:text-4xl
                    font-semibold
                    mb-2
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="
                    text-zinc-400
                    mb-6
                  "
                >
                  {project.subtitle}
                </p>

                <p
                  className="
                    text-zinc-300
                    leading-8
                    text-lg
                    mb-8
                  "
                >
                  {project.description}
                </p>

                {/* Metrics */}

                <div
                  className="
                    grid
                    grid-cols-2
                    gap-4
                    mb-8
                  "
                >
                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="
                        border
                        border-zinc-800
                        rounded-2xl
                        bg-zinc-900/30
                        p-4
                        text-center
                        text-zinc-300
                        transition-all
                        duration-300
                        hover:border-zinc-500
                        hover:bg-zinc-900/60
                      "
                    >
                      {metric}
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}

                <div
                  className="
                    flex
                    flex-wrap
                    gap-3
                    mb-8
                  "
                >
                  {project.stack.map((tech) => (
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

                {/* Buttons */}

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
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
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN IMAGE MODAL */}

      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="
            fixed
            inset-0
            z-[999]
            bg-black/95
            flex
            items-center
            justify-center
            p-6
          "
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="
              absolute
              top-6
              right-6
              text-white
              hover:opacity-70
              transition-all
            "
          >
            <X size={40} />
          </button>

          <img
            src={selectedImage}
            alt="Project Preview"
            onClick={(e) => e.stopPropagation()}
            className="
              max-w-[95vw]
              max-h-[90vh]
              object-contain
              rounded-2xl
            "
          />
        </div>
      )}
    </section>
  );
}