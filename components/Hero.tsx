
import { FaLocationArrow } from "react-icons/fa";
import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { socialMedia } from "@/data";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="pb-20 pt-36 relative">

      {/* Spotlight Effects */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight
          className="left-80 top-28 h-[80vh] w-[50vw]"
          fill="blue"
        />
      </div>

      {/* Background */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white
        dark:bg-grid-white/[0.04] bg-grid-black-100/[0.03]
        absolute top-0 left-0 flex items-center justify-start"
      >
        <div
          className="absolute pointer-events-none inset-0 flex
          items-center justify-center dark:bg-black-100 bg-white
          [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      {/* Hero Introduction */}
      <div className="flex flex-col items-center justify-center relative my-20 z-10">

        <div className="w-[90vw] md:max-w-3xl lg:max-w-3xl
        flex flex-col items-center justify-center mt-[-100px]">

          {/* Greeting */}
          <TextGenerateEffect
            words="Hello,"
            className="uppercase tracking-widest text-sm md:text-base
            text-center text-blue-100 max-w-80"
          />

          {/* Name */}
          <TextGenerateEffect
            words="I am Kushal Gupta"
            className="text-center text-[33.6px] md:text-[3.8rem]
            lg:text-[3.5rem] text-white"
          />

          {/* Professional Introduction */}
          <div className="w-full mt-8 space-y-5 text-left">

            <p className="text-white/90 text-[15px] md:text-[17px]
            leading-7 md:leading-8">
              I'm a Software Engineer with 1.5 years of experience,
              interested in building scalable software systems and
              intelligent applications using modern technologies.
            </p>

            <p className="text-white/90 text-[15px] md:text-[17px]
            leading-7 md:leading-8">
              My experience spans{" "}
              <span className="text-purple font-semibold">
                Classical Machine Learning and AI/ML
              </span>
              , including information retrieval, search relevance,
              learning to rank, predictive modelling, and data-driven
              problem solving.
            </p>

            <p className="text-white/90 text-[15px] md:text-[17px]
            leading-7 md:leading-8">
              I'm also exploring{" "}
              <span className="text-purple font-semibold">
                Generative AI
              </span>
              , including Large Language Models (LLMs), Retrieval
              Augmented Generation (RAG), vector databases,
              embeddings, fine-tuning, and Agentic AI systems.
            </p>

            <p className="text-white/90 text-[15px] md:text-[17px]
            leading-7 md:leading-8">
              My technical interests include backend development,
              API design, databases, distributed systems, and
              building reliable applications using Python,
              SQL, NoSQL databases, and modern frameworks.
            </p>

            <p className="text-white/80 text-[15px] md:text-[17px]
            leading-7 md:leading-8">
              Outside engineering, I enjoy writing about technology,
              exploring new ideas, building side projects, and
              continuously learning.
            </p>

          </div>

          {/* Social Links */}
          <div className="w-full mt-7 flex flex-wrap items-center gap-4">

            <span className="text-white/80 text-sm md:text-base">
              Social Links:
            </span>

            {socialMedia.map((info) => (
              <a
                href={info.url}
                key={info.id}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Social media profile"
                className="w-7 h-7 md:w-8 md:h-8 cursor-pointer
                flex justify-center items-center transition-transform
                hover:scale-110"
              >
                <Image
                  src={info.img}
                  alt="Social icon"
                  width={24}
                  height={24}
                />
              </a>
            ))}

          </div>

        </div>
      </div>

      {/* Resume Button */}
      <div className="absolute top-[35px] right-4 z-20
      sm:top-[25px] md:top-[8px] lg:top-[8px]">

        <a
          href="https://drive.google.com/file/d/1i3iofKm2QMdyJBi_fJcV4mKXDt2GbOaz/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MagicButton
            title="Resume"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>

      </div>

    </div>
  );
};

export default Hero;
