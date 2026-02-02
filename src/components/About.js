import React from "react";
import AboutImage from "../assets/img/about.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });
    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <h2 className="font-general text-sm uppercase md:text-[10px]">
          Welcome On Track
        </h2>
        <AnimatedTitle
          title="Track <b>Born</b> Performance. Road <br />Legal<b></b>Power."
          containerClass="mt-5 !text-black text-center"
        />
        <div className="about-subtext">
          <p>The Porsche 911 isn’t just a car it’s the timeless benchmark of performance.</p>
          <p>For decades, the 911 has defined what a true sports car should feel like.</p>
        </div>
      </div>
      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src={AboutImage}
            alt="Backgound"
            className="absolute left-0 top-0 size-full  object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
