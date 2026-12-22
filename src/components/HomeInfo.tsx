import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";
import { SITE_NAME } from "../constants";

type InfoBoxProps = {
  text: string;
  link: string;
  btnText: string;
};

type HomeStage = 1 | 2 | 3 | 4;

type HomeInfoProps = {
  currentStage: HomeStage;
};

// info box
const InfoBox = ({ text, link, btnText }: InfoBoxProps) => (
  <div className="info-box">
    {/* info text */}
    <p className="font-medium sm:text-xl text-center">{text}</p>

    {/* info right arrow */}
    <Link to={link} className="neo-brutalism-white neo-btn" title={btnText}>
      {btnText}
      <img src={arrow} alt="Arrow" className="w-4 h-4 object-contain" />
    </Link>
  </div>
);

// render content (based upon current user cursor location)
const renderContent: Record<HomeStage, ReactNode> = {
  1: (
    <h1 className="sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
      Hi, I am <span className="font-semibold">{SITE_NAME.split(" ")[0]}</span>
      👋
      <br />An AI & ML Developer from India.
    </h1>
  ),
  2: (
    <InfoBox
      text="I’m a CSE (AI & ML) student who enjoys building useful products with modern web and AI technologies."
      link="/about"
      btnText="Learn more"
    />
  ),
  3: (
    <InfoBox
      text="Explore the full-stack and AI-powered projects I have been building."
      link="/projects"
      btnText="Explore projects"
    />
  ),
  4: (
    <InfoBox
      text="Have an idea or an opportunity? Let’s connect and build something meaningful."
      link="/contact"
      btnText="Let's talk"
    />
  ),
};

// home info
const HomeInfo = ({ currentStage }: HomeInfoProps) => {
  return renderContent[currentStage] || null;
};

export default HomeInfo;
