import { useEffect, useRef } from 'react';
import heroVideo from '../assets/background_video.mp4';
import './Hero2.css';
import { ENQUIRY_URL } from '../pages/contactMail';

const Hero2 = () => {
  const videoRef = useRef(null);
  // Visitors who ask for less motion get a still frame instead of a moving video.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      const video = videoRef.current;
      if (!video) return;
      if (reduced.matches) video.pause();
      else video.play().catch(() => {});
    };
    apply();
    reduced.addEventListener('change', apply);
    return () => reduced.removeEventListener('change', apply);
  }, []);

  return (
    <section className="hero" id="home" aria-label="Recommerce">
      <video
        ref={videoRef}
        className="hero__video"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        disablePictureInPicture
        disableRemotePlayback
      />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__title-line">Unlocking Infinite Possibilities</span>
          <span className="hero__title-line">Connecting Industries</span>
        </h1>

        <p className="hero__outline">Pioneering Sustainability for a Thriving Tomorrow</p>

        <a className="btn-primary hero__cta" href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer">
          ENQUIRE NOW &rarr;
        </a>
      </div>
    </section>
  );
};

export default Hero2;
