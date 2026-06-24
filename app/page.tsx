"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import HomeHeader from "./components/HomeHeader";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prepareVideo = () => {
      const video = videoRef.current;
      if (!video) return;

      video.muted = true;
      video.defaultMuted = true;
      video.volume = 0;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");

      return video;
    };

    const playVideo = () => {
      const video = prepareVideo();
      if (!video || !video.paused) return;

      video.play().catch(() => {
        // Mobile browsers may delay autoplay until the page is fully active.
      });
    };

    playVideo();

    const retryDelays = [200, 600, 1200, 2400];
    const retryTimers = retryDelays.map((delay) =>
      window.setTimeout(playVideo, delay)
    );

    const handlePageShow = () => playVideo();
    const handleVisibilityChange = () => {
      if (!document.hidden) playVideo();
    };
    const handleFirstInteraction = () => playVideo();
    const video = prepareVideo();

    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("focus", playVideo);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("touchstart", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("pointerdown", handleFirstInteraction);
    window.addEventListener("scroll", handleFirstInteraction, {
      passive: true,
    });
    video?.addEventListener("loadeddata", playVideo);
    video?.addEventListener("canplay", playVideo);

    return () => {
      retryTimers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("focus", playVideo);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      video?.removeEventListener("loadeddata", playVideo);
      video?.removeEventListener("canplay", playVideo);
    };
  }, []);

  return (
    <main className="bg-black min-h-screen">
      <HomeHeader />
      <div className="relative h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          disablePictureInPicture
          preload="auto"
          aria-hidden="true"
        >
          <source
            src="/videos/homepage-loop-mobile.m4v"
            media="(max-width: 768px)"
            type="video/mp4"
          />
          <source src="/videos/homepage-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/20" />

        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-white text-center px-4 gap-8">
          <h1 className="w-6/12 max-sm:w-full max-sm:text-2xl text-4xl leading-relaxed font-light">
            Luke & Noah Clarke are a Northeastern and Mid-Atlantic based
            filmmaking duo.
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <p className="text-xl max-sm:text-base z-50 hover:scale-110 transition-transform bg-white text-black rounded-full py-2 px-6 cursor-pointer">
              <Link href="/work">View Work</Link>
            </p>
            <p className="text-xl max-sm:text-base z-50 hover:scale-110 transition-transform bg-transparent text-white border border-white rounded-full py-2 px-6 cursor-pointer">
              <Link href="/about">About the Duo</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
