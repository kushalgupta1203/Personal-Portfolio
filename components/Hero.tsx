
import { FaLocationArrow } from "react-icons/fa";
import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
// import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { socialMedia } from "@/data";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="pb-10 pt-36 relative">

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
        absolute top-0 left-0"
      >
        <div
          className="absolute pointer-events-none inset-0 flex
          items-center justify-center dark:bg-black-100 bg-white
          [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-[90vw] max-w-3xl mx-auto mt-[-20px]">

        {/* Name */}
        <h1 className="text-left text-[34px] md:text-[3.5rem]
        lg:text-[3.8rem] font-bold text-white">
          Hi, I&apos;m Kushal Gupta.
        </h1>
        {/* <div className="text-left">
          <TextGenerateEffect
            words="Hi, I'm Kushal Gupta."
            className="text-left text-[34px] md:text-[3.5rem]
            lg:text-[3.8rem] text-white"
          />
        </div> */}
        {/* Role */}
        <h2 className="mt-5 text-xl md:text-2xl
        font-semibold text-purple text-left">
          Software & AI/ML Engineer
        </h2>

        {/* Experience */}
        <p className="mt-2 text-sm md:text-base
        text-white/60 tracking-wide text-left">
          1.5+ Years of Professional Experience
        </p>

        {/* Introduction */}
        <div className="mt-9 space-y-5 text-left">

          <p className="text-white/90 text-[15px] md:text-[17px]
          leading-7 md:leading-8 text-justify">
            I&apos;m a Software Engineer who builds scalable software,
            intelligent applications, and data-driven systems, turning
            complex problems into reliable products.
          </p>

          <p className="text-white/90 text-[15px] md:text-[17px]
          leading-7 md:leading-8 text-justify">
            I have experience in{" "}
            <span className="text-purple font-semibold">
              Backend Engineering, Classical Machine Learning, and
              Generative AI
            </span>
            , covering search relevance, learning to rank, API
            development, databases, LLMs, RAG, embeddings, vector
            databases, and agentic workflows.
          </p>

          <p className="text-white/90 text-[15px] md:text-[17px]
          leading-7 md:leading-8 text-justify">
            I work in Python and care about system design
            and clean, maintainable code. Outside work, I build side
            projects and experiment with new technologies.
          </p>

          <p className="text-white text-[15px] md:text-[17px]
          leading-7 md:leading-8 text-justify">
            I&apos;m open to{" "}
            <span className="text-purple font-semibold">
              Software Engineering, Backend, and AI/ML opportunities
            </span>
            . Feel free to connect with me at kushalgupta1203@gmail.com or check out my resume.
          </p>

        </div>

      </div>

      {/* Social Links (top left) */}
      <div className="absolute top-[35px] left-4 z-20
      sm:top-[25px] md:top-[8px] lg:top-[8px]
      h-12 md:mt-10 flex items-center md:gap-3 gap-6">
        {socialMedia.map((info) => (
          <a
            href={info.url}
            key={info.id}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Social media profile"
            className="w-6 h-6 sm:w-12 sm:h-12 md:w-12 md:h-12 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border-0 border-black-300 sm:border-2"
          >
            <Image
              src={info.img}
              alt="Social icon"
              width={20}
              height={20}
            />
          </a>
        ))}
      </div>
      {/* Resume Button */}
      <div className="absolute top-[35px] right-4 z-20
      sm:top-[25px] md:top-[8px] lg:top-[8px]">

        <a
          href="https://drive.google.com/file/d/1-RU2xPEkZqXL6CDVRQ8JYTu4r0DYiDol/view?usp=sharing"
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
