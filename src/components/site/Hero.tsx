import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Atom,
  BookOpen,
  GraduationCap,
  HeartHandshake,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { photos } from "@/lib/photos";

const headline = ["Where", "Every", "Child", "Discovers", "Their", "Potential."];
const strip = [
  { icon: GraduationCap, label: "Nursery to Grade 10" },
  { icon: Sparkles, label: "Modern Education" },
  { icon: HeartHandshake, label: "Values-Based Learning" },
  { icon: BookOpen, label: "Holistic Development" },
];

const heroVideos = [
  {
    src: "/assets/aistudio/Students_entering_school_and_lea__5b2cb78a_695d7563.mp4",
    label: "Campus & Labs I",
    ariaLabel: "Play campus and labs film 1",
  },
  {
    src: "/assets/aistudio/Students_entering_school_and_lea__4a424cbc_f2bc538c.mp4",
    label: "Campus & Labs II",
    ariaLabel: "Play campus and labs film 2",
  },
] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [activeVideo, setActiveVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = index === activeVideo ? isMuted : true;
      if (index === activeVideo && isPlaying) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [activeVideo, isPlaying, isMuted]);

  const handleSelectVideo = (index: number) => {
    const nextVideo = videoRefs.current[index];
    if (nextVideo) {
      nextVideo.currentTime = 0;
    }
    setActiveVideo(index);
    setIsPlaying(true);
  };

  const handleVideoEnded = (index: number) => {
    if (index !== activeVideo || !isPlaying) return;
    const nextIndex = (index + 1) % heroVideos.length;
    const nextVideo = videoRefs.current[nextIndex];
    if (nextVideo) {
      nextVideo.currentTime = 0;
    }
    setActiveVideo(nextIndex);
  };

  return (
    <section
      ref={ref}
      className="relative isolate flex viewport-screen flex-col justify-between overflow-hidden bg-navy-deep"
    >
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-20 h-[118%]">
        <img
          src={photos.sportsRings}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {heroVideos.map((video, index) => {
          const isActive = index === activeVideo;
          return (
            <video
              key={video.src}
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={video.src}
              poster={photos.sportsRings}
              muted={isActive ? isMuted : true}
              playsInline
              autoPlay={isActive}
              preload={isActive ? "auto" : "metadata"}
              onEnded={() => handleVideoEnded(index)}
              aria-hidden={!isActive}
              className={`absolute inset-0 h-full w-full object-cover object-center brightness-110 contrast-[1.03] saturate-[1.06] transition-opacity duration-1000 ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
          );
        })}
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep/65 via-navy-deep/30 to-transparent max-lg:from-navy-deep/60 max-lg:via-navy-deep/35 max-lg:to-navy-deep/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/65 via-transparent to-navy-deep/25" />

      {/* floating subtle accent */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[6%] top-[22%] hidden h-3 w-3 rounded-full bg-gold lg:block"
      />

      <motion.div
        style={{ opacity: fade }}
        className="container-x my-auto grid items-end gap-8 pb-6 pt-[calc(6.5rem+env(safe-area-inset-top))] sm:pb-8 sm:pt-[calc(7.5rem+env(safe-area-inset-top))] lg:grid-cols-12 lg:gap-10 lg:py-10 lg:pt-[calc(7rem+env(safe-area-inset-top))]"
      >
        <div className="min-w-0 lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-on-dark/20 bg-navy-deep/45 px-3.5 py-1.5 text-xs font-medium text-on-dark backdrop-blur-md sm:px-4 sm:text-sm"
          >
            <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-gold" />
            <span className="truncate">Falaknuma, Hyderabad · Since 2007</span>
          </motion.span>
          <h1 className="mt-6 text-[clamp(2.1rem,8.5vw,2.85rem)] font-extrabold leading-[1.04] text-on-dark drop-shadow-[0_2px_16px_rgba(11,17,32,0.65)] sm:mt-7 sm:text-6xl lg:text-[clamp(3.25rem,4.8vw,4.6rem)]">
            {headline.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className={`inline-block ${w === "Potential." ? "text-gold" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-on-dark drop-shadow-[0_1px_12px_rgba(11,17,32,0.75)] sm:mt-7 sm:text-xl"
          >
            Building confident minds, strong values, and brighter futures through modern education and holistic development.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap"
          >
            <Link
              to="/about"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-on-dark px-7 py-3.5 font-bold text-navy transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              Explore Our School{" "}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/"
              hash="enquiry"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-bold text-navy-deep transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              Admissions Open – 2027–2028{" "}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col gap-4 lg:col-span-5 lg:items-end"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden items-center gap-3 rounded-2xl bg-background/95 p-4 shadow-lift backdrop-blur lg:flex"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-navy">
              <Atom className="h-5 w-5" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-display font-bold text-navy">National Finalist</span>
              <span className="text-muted-foreground">Science Champs 2025</span>
            </span>
          </motion.div>

          <div
            role="group"
            aria-label="Hero video controls"
            className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-on-dark/20 bg-navy-deep/55 p-1.5 backdrop-blur-md"
          >
            {heroVideos.map((video, index) => {
              const isActive = index === activeVideo;
              return (
                <button
                  key={video.src}
                  type="button"
                  onClick={() => handleSelectVideo(index)}
                  aria-label={video.ariaLabel}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition sm:text-[13px] ${
                    isActive
                      ? "bg-gold text-navy-deep shadow-sm"
                      : "text-on-dark/85 hover:bg-on-dark/15 hover:text-on-dark"
                  }`}
                >
                  <span className="tabular-nums">0{index + 1}</span>
                  <span className="hidden sm:inline">{video.label}</span>
                </button>
              );
            })}
            <span aria-hidden className="mx-0.5 h-5 w-px bg-on-dark/20" />
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause background video" : "Play background video"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-on-dark transition hover:bg-on-dark/15"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? "Unmute background video" : "Mute background video"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-on-dark transition hover:bg-on-dark/15"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
        </motion.div>
      </motion.div>

      <div className="relative mt-auto pt-2">
        <div className="container-x">
          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-t-2xl bg-on-dark/10 backdrop-blur-md sm:rounded-t-3xl md:grid-cols-4"
          >
            {strip.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 bg-navy-deep/65 px-3.5 py-4 text-xs font-semibold text-on-dark sm:gap-3 sm:px-5 sm:py-5 sm:text-sm lg:text-base"
              >
                <Icon className="h-4 w-4 shrink-0 text-gold sm:h-5 sm:w-5" /> <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

