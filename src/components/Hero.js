import React, { useEffect } from "react";
import PorscheImage from "../assets/img/porsche.png";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  useEffect(() => {
    const videoFrame = document.querySelector("#video-frame");
    if (videoFrame) {
      gsap.set(videoFrame, {
        clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
        borderRadius: "0% 0% 40% 10%",
      });

      gsap.from(videoFrame, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        borderRadius: "0% 0% 0% 0%",
        duration: 2,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: videoFrame,
          start: "center center",
          end: "bottom center",
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={PorscheImage}
            alt="Porsche GT3 RS"
            className="absolute z-10 w-full max-w-4xl object-contain drop-shadow-2xl"
          />
        </div>

        <h1 className="special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75 uppercase">
          C<b>A</b>RS
        </h1>
        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className="special-font hero-heading text-blue-100 uppercase">
              sp<b>ee</b>d
            </h1>
            <p className="mb-5 max-w-64 font-robert-regular text-blue-100">
              Just Like Your Lightning McQueen <br /> In The Fast Lane
            </p>
            <Button
              id="watch-trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="!bg-yellow-300 flex-center gap-1"
            />
          </div>
        </div>
      </div>
      <h1 className="special-font hero-heading absolute bottom-(-5) right-5 text-black">
        C<b>A</b>RS
      </h1>
    </div>
  );
};

export default Hero;
