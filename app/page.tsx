import { getYouTubeId } from "@/lib/content-model";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/IMG_1748.jpeg";
import track from "@/assets/IMG_1747.jpeg";
import athlete from "@/assets/IMG_1745.jpeg";

const photos = [
  { image: portrait, alt: "Vedant smiling on a city street", className: "hero-photo-portrait" },
  { image: athlete, alt: "Vedant smiling in his running uniform", className: "hero-photo-athlete" },
  { image: track, alt: "Vedant competing in a track race", className: "hero-photo-track" },
];

export default function HomePage() {
  const videoId = getYouTubeId(process.env.HOME_YOUTUBE_URL ?? "");
  return (
    <div className="home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Welcome to my personal website</p>
          <h1 id="hero-title">Vedant<br /><span>Bhattacharyya</span><span className="hero-period">.</span></h1>
          {videoId && (
            <iframe
              className="mx-auto mt-6 block aspect-video w-full max-w-2xl rounded-xl border-0"
              title="Meet Vedant Bhattacharyya"
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
          <div className="hero-intro">
            <p className="hero-lead">I’m a computer science senior at Rice, where I compete in Division I track and cross country.</p>
            <p>I’m interested in applied AI, software engineering, distributed systems, and embedded engineering.</p>
            <p>On the side, I’ve been picking up guitar and hope to do some travelling in summer 2027.</p>
            <section className="hero-availability">
              <h2>I’m looking for</h2>
              <dl>
                <div>
                  <dt>A Houston-based or remote co-op</dt>
                  <dd>January – May 2027</dd>
                </div>
                <div>
                  <dt>A full-time role in NYC</dt>
                  <dd>August 2027 onwards</dd>
                </div>
              </dl>
            </section>
          </div>
          <div className="hero-links">
            <Link href="/projects">Explore my projects <span aria-hidden="true">↗</span></Link>
            <Link href="/blog">Read my notes <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="hero-photos" aria-label="Three moments from my life">
          {photos.map((photo, index) => (
            <figure key={photo.image.src} className={`hero-photo ${photo.className}`}>
              <div className="photo-treatment">
                <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 640px) 32vw, (max-width: 1024px) 28vw, 310px" preload={index === 1} />
              </div>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
