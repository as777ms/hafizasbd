import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";  // ADD THIS
gsap.registerPlugin(ScrollTrigger);                  // AND THIS


import { useEffect, useRef } from 'react';
import './Page.css';
import { lazy, Suspense } from "react";
import Cakeim from "../components/cake/Cakeim";
import Songs from "../components/songs/Songs";
import Bubble from "../components/commic_stuff/Bubble";

const Section2 = lazy(() => import("../components/section2/Section2"));
const Section3 = lazy(() => import("../components/section3/Section3"));

const Heart = lazy(() => import("../components/heart/Heart"));  

const Page = ({ balloon, balloon2, }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".calm_text", {
        y: 20,
        opacity: 0,
        duration: 1.8,
        ease: "power2.out",
      });

      gsap.to(".parallax", {
  backgroundPositionY: "40%",
  ease: "none",
  scrollTrigger: {
    trigger: ".parallax",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  }
});

    }, containerRef);

    const el = containerRef.current?.querySelector('#parallax');
    if (!el) return;

    const handleScroll = () => {
      const offset = window.pageYOffset;
      el.style.backgroundPosition = `center ${offset * 0.7}px`;;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div className="main" ref={containerRef}>
      <div className="parallax" id="parallax">
        
         {/* <FallingLeaves leafCount={30} alaf1={alaf1} alaf2={alaf2} alaf3={alaf3} alaf4={alaf4}/> */}
        
        <div className="main_nn">

        <div className="ballon_l">
            <img src={balloon} alt="" className="img_ballonl"/>
        </div>
        <div className="div_cake">
        <Cakeim />
        </div>
        <div className="ballon_r">
            <img src={balloon2} alt="" className="img_ballonr"/>
        </div>
        </div>
        <div className="calm_text lightning_light">
  <h2>
    Some people arrive like autumn—quiet, warm and unforgettable.
    <br />
    <span className="accent">Happy birthday.</span>
  </h2>
</div>

      </div>

      <div className="block parallax2">
      {/* <Suspense fallback={<div className="centered-loader"><ClipLoader size={60} /></div>}>
          <Section2 wolf2={wolf2} />
        </Suspense>
      </div>

      <div className="block parallax3">
        <Suspense fallback={<div className="centered-loader"><ClipLoader size={60} /></div>}>
          <Section3 />
        </Suspense>
        </div>
      <div className="block parallax4">
        <Suspense fallback={<div className="centered-loader"><ClipLoader size={60} /></div>}>
          <Section4 zwolf={zwolf} wolfxanda={wolfxanda}/>
        </Suspense>
        <Suspense fallback={<div className="centered-loader"><ClipLoader size={60} /></div>}>
          <Section5 />
        </Suspense> */}
        {/* <Songs song1={song1} song2={song2} song3={song3} song4={song4} song5={song5} song6={song6} song7={song7} song8={song8} song9={song9} song10={song10} song11={song11} song12={song12} song13={song13} song14={song14} song15={song15}/> */}
        <div className="another">
            <Bubble text="I really dont know how and with what feel this section sorry... im too scared"/>
      
      </div>
      <div className="another">
            <Bubble text="I forget what i wanted to write during creating and solving bags sorry"/>
      
      </div>
      </div>
    </div>
    </>
  );
};

export default Page;  