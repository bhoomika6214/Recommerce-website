import { useEffect, useRef } from 'react';
import heroVideo from '../assets/background_video.mp4';
import './Hero2.css';
import { ENQUIRY_URL } from '../pages/contactMail';

// The words that rotate after "Connecting", in this order. The stylesheet times them: 8 words x 2.4 s.
const TOPICS = [
  'Industries',
  'Ecosystems',
  'Innovations',
  'Resources',
  'Technologies',
  'Businesses',
  'Communities',
  'Opportunities',
];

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
          <span className="hero__title-line">Unlocking Infinite Possibilities.</span>
          <span className="hero__row">
            <span className="hero__title-line">Connecting</span>
            {/* Every word sits in the same grid cell, so the box is as wide and tall as the longest one: nothing shifts when the words change. */}
            <span className="hero__rotator" aria-hidden="true">
              {TOPICS.map((t, i) => (
                <span className="hero__word" key={t} style={{ animationDelay: `${i * 2.4}s` }}>
                  {t}
                </span>
              ))}
            </span>
            <span className="hero__sr">{TOPICS.join(', ')}</span>
          </span>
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
