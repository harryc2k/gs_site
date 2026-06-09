"use client";

import Image from "next/image";
import { Play, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  type: "quote" | "video";
  videoUrl?: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Mitushi",
    role: "German Seekho Student",
    quote: "If you're a beginner trying to find your footing, this is a good place to start. And if you're at an intermediate level and feel like you've hit a plateau, it addresses that gap directly. I'd recommend it without hesitation.",
    image: "/students/mitushi.png",
    type: "quote"
  },
  {
    id: "2",
    name: "Student.",
    role: "German Seekho Student",
    quote: "",
    image: "/images/student-2.jpg",
    type: "video",
    videoUrl: "/videos/51dc3a7be5954a7f9d6b041309e196f1.MP4"
  },
  {
    id: "3",
    name: "Vignesh",
    role: "German Seekho Student",
    quote: "The concepts were broken down in a way that actually made sense, and you could follow along without constantly stopping to look things up.",
    image: "/students/vignesh.png",
    type: "quote"
  },
  {
    id: "4",
    name: "Student.",
    role: "German Seekho Student",
    quote: "",
    image: "/images/student-2.jpg",
    type: "video",
    videoUrl: "/videos/1137befca604403ca6f7168557b2b819.MP4"
  },
  {
    id: "5",
    name: "Swetha",
    role: "German Seekho Student",
    quote: "Ayushi was incredibly friendly and patient, making sure that each student fully understood the concepts. Her classes made learning a foreign language really fun and exciting, and she's always open to help you. I highly recommend her class to anyone looking to begin their German learning journey!",
    image: "/students/swetha.png",
    type: "quote"
  },
  {
    id: "6",
    name: "Student.",
    role: "German Seekho Student",
    quote: "",
    image: "/images/student-2.jpg",
    type: "video",
    videoUrl: "/videos/f55226061c614952984a9f61534fea33.MP4"
  },
  {
    id: "7",
    name: "Student.",
    role: "German Seekho Student",
    quote: "",
    image: "/images/student-2.jpg",
    type: "video",
    videoUrl: "/videos/ffcfd341a25546cb837f7c85321e9d3f.MP4"
  },
  {
    id: "8",
    name: "Megha",
    role: "German Seekho Student",
    quote: "I had actually predecided that I could never learn the language and had stopped even trying until someone recommended Ayushi Garg. I started with her two-day A1 demo class, and since then, there has been no looking back. I continued through A2 and am now studying B1 with her; her study material is so precise and on point that it helped me truly fall in love with the language while making me feel completely exam-ready.",
    image: "/students/megha.png",
    type: "quote"
  }
];

// Initial slot assignments: which testimonial index is shown in each slot
// Slots 0,1,2 are quote slots; Slots 3,4 are video slots
const INITIAL_QUOTE_SLOTS = [0, 2, 4]; // testimonials[0], [2], [4]
const INITIAL_VIDEO_SLOTS = [1, 3];     // testimonials[1], [3]

const ALL_QUOTE_INDICES = testimonials
  .map((t, i) => ({ t, i }))
  .filter(({ t }) => t.type === "quote")
  .map(({ i }) => i); // [0, 2, 4, 7]

const ALL_VIDEO_INDICES = testimonials
  .map((t, i) => ({ t, i }))
  .filter(({ t }) => t.type === "video")
  .map(({ i }) => i); // [1, 3, 5, 6]

function getRandomInterval() {
  return (Math.random() * 16 + 8) * 1000; // 7–15 seconds
}

function VideoTestimonial({ testimonial, onPlayingChange }: { testimonial: Testimonial; onPlayingChange?: (playing: boolean) => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const setPlaying = (val: boolean) => {
    setIsPlaying(val);
    onPlayingChange?.(val);
  };

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setPlaying(false);
    } else {
      video.play();
      setPlaying(true);
    }
  };

  const handleVideoEnd = () => {
    setPlaying(false);
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-lg shadow-foreground/5 bg-card border border-border aspect-[9/16] group cursor-pointer"
      onClick={handlePlayPause}
    >
      <video
        ref={videoRef}
        src={`${testimonial.videoUrl}#t=0.001`}
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        playsInline
        onEnded={handleVideoEnd}
      />
      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t from-[#1f1f1f]/90 via-[#1f1f1f]/30 to-transparent transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`} />
      {/* Bottom glow */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-gradient-to-t from-[#d4b24c]/30 to-transparent blur-2xl transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`} />
      
      {/* Play button */}
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center shadow-xl shadow-primary/30 transition-all duration-300 group-hover:scale-110 ${isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <Play className="w-6 h-6 text-primary-foreground fill-primary-foreground ml-1" />
      </div>
      
      {/* Info */}
      <div className={`absolute bottom-0 left-0 right-0 p-5 transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`}>
        <p className="text-[#f7f7f5] font-medium">{testimonial.name}</p>
        <p className="text-[#c5c5c5] text-sm">{testimonial.role}</p>
      </div>
    </div>
  );
}

function QuoteTestimonial({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-card rounded-3xl p-6 shadow-lg shadow-foreground/5 border border-border relative overflow-hidden h-full">
      {/* Glow from bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-gradient-to-t from-[#d4b24c]/15 to-transparent blur-xl" />
      
      <div className="relative z-10">
        <Quote className="w-8 h-8 text-primary/40 mb-4" />
        <p className="text-foreground/90 leading-relaxed mb-6 text-l">
          &quot;{testimonial.quote}&quot;
        </p>
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20">
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-medium text-foreground">{testimonial.name}</p>
            <p className="text-muted-foreground text-sm">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RotatingSlot({
  pool,
  initialIndex,
  activeIndices,
  onSwap,
  slotId,
  render,
  isVisible,
  isLocked,
}: {
  pool: number[];
  initialIndex: number;
  activeIndices: number[];
  onSwap: (slotId: string, oldIndex: number, newIndex: number) => void;
  slotId: string;
  render: (testimonial: Testimonial, onPlayingChange: (playing: boolean) => void) => React.ReactNode;
  isVisible: boolean;
  isLocked?: boolean;
}) {
  // We keep two layers (A and B) and alternate which is visible
  const [layerA, setLayerA] = useState(initialIndex);
  const [layerB, setLayerB] = useState(initialIndex);
  const [showA, setShowA] = useState(true); // true = A is visible, false = B is visible
  const [height, setHeight] = useState<number | undefined>(undefined);

  const containerRef = useRef<HTMLDivElement>(null);
  const layerARef = useRef<HTMLDivElement>(null);
  const layerBRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndicesRef = useRef(activeIndices);
  const currentIndexRef = useRef(initialIndex);
  const showARef = useRef(true);
  const isVisibleRef = useRef(isVisible);
  const isLockedRef = useRef(isLocked ?? false);

  useEffect(() => {
    isVisibleRef.current = isVisible;
  }, [isVisible]);

  useEffect(() => {
    isLockedRef.current = isLocked ?? false;
  }, [isLocked]);

  useEffect(() => {
    activeIndicesRef.current = activeIndices;
  }, [activeIndices]);

  // Measure initial height
  useEffect(() => {
    const el = showARef.current ? layerARef.current : layerBRef.current;
    if (el) {
      setHeight(el.offsetHeight);
    }
  }, []);

  const scheduleSwap = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      // If not visible or video is playing, wait and try again later
      if (!isVisibleRef.current || isLockedRef.current) {
        scheduleSwap();
        return;
      }

      const available = pool.filter(
        (i) => !activeIndicesRef.current.includes(i)
      );
      if (available.length === 0) {
        scheduleSwap();
        return;
      }
      const pick = available[Math.floor(Math.random() * available.length)];
      const oldIndex = currentIndexRef.current;

      // Load the new content into the hidden layer
      if (showARef.current) {
        setLayerB(pick);
      } else {
        setLayerA(pick);
      }

      // Wait a frame for the hidden layer to render and measure its height
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const incomingRef = showARef.current ? layerBRef.current : layerARef.current;
          if (incomingRef) {
            setHeight(incomingRef.offsetHeight);
          }

          // Crossfade: toggle visibility
          const nextShowA = !showARef.current;
          setShowA(nextShowA);
          showARef.current = nextShowA;
          currentIndexRef.current = pick;

          // After the transition completes, update active indices and schedule next
          swapTimeoutRef.current = setTimeout(() => {
            onSwap(slotId, oldIndex, pick);
            scheduleSwap();
          }, 700);
        });
      });
    }, getRandomInterval());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool, onSwap, slotId]);

  useEffect(() => {
    scheduleSwap();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (swapTimeoutRef.current) clearTimeout(swapTimeoutRef.current);
    };
  }, [scheduleSwap]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden transition-[height] duration-600 ease-in-out"
      style={height !== undefined ? { height } : undefined}
    >
      {/* Layer A */}
      <div
        ref={layerARef}
        className={`absolute inset-x-0 top-0 transition-opacity duration-600 ease-in-out ${
          showA ? "opacity-100 z-10" : "opacity-0 z-0"
        }`}
      >
        {render(testimonials[layerA], (playing) => { if (showARef.current) isLockedRef.current = playing; })}
      </div>
      {/* Layer B */}
      <div
        ref={layerBRef}
        className={`absolute inset-x-0 top-0 transition-opacity duration-600 ease-in-out ${
          showA ? "opacity-0 z-0" : "opacity-100 z-10"
        }`}
      >
        {render(testimonials[layerB], (playing) => { if (!showARef.current) isLockedRef.current = playing; })}
      </div>
    </div>
  );
}

export function Testimonials() {
  // Track which testimonial indices are currently visible across all slots
  const [activeQuoteIndices, setActiveQuoteIndices] = useState<number[]>(INITIAL_QUOTE_SLOTS);
  const [activeVideoIndices, setActiveVideoIndices] = useState<number[]>(INITIAL_VIDEO_SLOTS);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleQuoteSwap = useCallback((slotId: string, oldIndex: number, newIndex: number) => {
    setActiveQuoteIndices((prev) =>
      prev.map((i) => (i === oldIndex ? newIndex : i))
    );
  }, []);

  const handleVideoSwap = useCallback((slotId: string, oldIndex: number, newIndex: number) => {
    setActiveVideoIndices((prev) =>
      prev.map((i) => (i === oldIndex ? newIndex : i))
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 relative overflow-hidden bg-muted/50">
      {/* Background decorations */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-gradient-to-r from-[#d4b24c]/10 to-transparent blur-3xl rounded-full -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gradient-to-t from-[#d4b24c]/15 to-transparent blur-3xl rounded-full translate-x-1/4" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6 text-balance">
            Hear From Our Students
          </h2>
        </div>
        
        {/* Testimonials Grid - Mixed layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Video 1 - Tall */}
          <div className="row-span-2">
            <RotatingSlot
              pool={ALL_VIDEO_INDICES}
              initialIndex={INITIAL_VIDEO_SLOTS[0]}
              activeIndices={activeVideoIndices}
              onSwap={handleVideoSwap}
              slotId="video-0"
              render={(t, onPlayingChange) => <VideoTestimonial testimonial={t} onPlayingChange={onPlayingChange} />}
              isVisible={isSectionVisible}
            />
          </div>
          
          {/* Quote 1 */}
          <div>
            <RotatingSlot
              pool={ALL_QUOTE_INDICES}
              initialIndex={INITIAL_QUOTE_SLOTS[0]}
              activeIndices={activeQuoteIndices}
              onSwap={handleQuoteSwap}
              slotId="quote-0"
              render={(t) => <QuoteTestimonial testimonial={t} />}
              isVisible={isSectionVisible}
            />
          </div>
          
          {/* Quote 2 */}
          <div>
            <RotatingSlot
              pool={ALL_QUOTE_INDICES}
              initialIndex={INITIAL_QUOTE_SLOTS[1]}
              activeIndices={activeQuoteIndices}
              onSwap={handleQuoteSwap}
              slotId="quote-1"
              render={(t) => <QuoteTestimonial testimonial={t} />}
              isVisible={isSectionVisible}
            />
          </div>
          
          {/* Video 2 - Tall */}
          <div className="row-span-2">
            <RotatingSlot
              pool={ALL_VIDEO_INDICES}
              initialIndex={INITIAL_VIDEO_SLOTS[1]}
              activeIndices={activeVideoIndices}
              onSwap={handleVideoSwap}
              slotId="video-1"
              render={(t, onPlayingChange) => <VideoTestimonial testimonial={t} onPlayingChange={onPlayingChange} />}
              isVisible={isSectionVisible}
            />
          </div>
          
          {/* Quote 3 - Spans 2 columns on larger screens */}
          <div className="md:col-span-2">
            <RotatingSlot
              pool={ALL_QUOTE_INDICES}
              initialIndex={INITIAL_QUOTE_SLOTS[2]}
              activeIndices={activeQuoteIndices}
              onSwap={handleQuoteSwap}
              slotId="quote-2"
              render={(t) => <QuoteTestimonial testimonial={t} />}
              isVisible={isSectionVisible}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
