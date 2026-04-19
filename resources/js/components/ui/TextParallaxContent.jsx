import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";




const IMG_PADDING = 12;

const TextParallaxContent = ({ src, titleData= {}, children, padding = IMG_PADDING, className, mainClassName = "", idName = "" }) => {
  return (
    <div      
      style={{
        paddingLeft: padding,
        paddingRight: padding,
        backgroundColor: '#fff',
      }}
      className={mainClassName}
      id={idName}
    >
      <div className="relative h-[150vh] " > 
        {src.endsWith(".mp4") ? (
          <StickyVideo videoSrc={src} posterSrc="" className={className} />
        ) : (
          <StickyImage imgUrl={src} className={className} />
        )} 
        {titleData?.heading !== undefined ?
          <OverlayCopy subheading={titleData.subheading} heading={titleData.heading} />
          : <OverlayCopy3 data={titleData} />
        }   
        
      </div>
      {children}
    </div>
  );
};

const StickyVideo = ({ videoSrc, posterSrc = "", className = "" }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 7], [1, 0.99]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${posterSrc})`,
        backgroundSize: "fill",
        backgroundPosition: "center",
        height: `100vh`,
        top: 0,
        scale,
      }}
      ref={targetRef}
      className={`overflow-hidden ${className}`}
    >
      <video
        autoPlay
        loop
        muted
        playsinline
        className="absolute z-10 w-auto min-w-full min-h-full max-w-none object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-20 bg-black/70"></div>
    </motion.div>
  );
};


const StickyImage = ({ imgUrl, className = "" }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      ref={targetRef}
      className={`sticky z-0 overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute inset-0 bg-neutral-950/70"
        style={{
          opacity,
        }}
      />
    </motion.div>
  );
};

const OverlayCopy = ({ subheading, heading }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-white"
    >
      <p className="mb-2 text-center text-xl md:mb-4 md:text-3xl">
        {subheading}
      </p>
      <p className="text-center text-4xl font-bold md:text-7xl">{heading}</p>
      <div class="h-[3px] w-50 my-1 bg-gradient-to-l from-transparent to-green-600"></div>
    </motion.div>
  );
};

const OverlayCopy3 = ({data}) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-white"
    >
      {data}
    </motion.div>
  );
};


export default TextParallaxContent;
