"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient glow from bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#d4b24c]/20 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-[#d4b24c]/30 to-transparent blur-3xl rounded-full" />

      {/* Decorative logo watermark */}
      <div className="absolute left-1/2 -translate-x-1/2 lg:left-[8%] lg:translate-x-0 top-1/2 -translate-y-[calc(50%+50px)] h-[60%] lg:h-[85%] aspect-square opacity-[0.18] pointer-events-none select-none"
        style={{ filter: "invert(72%) sepia(60%) saturate(400%) hue-rotate(5deg) brightness(105%)" }}>
        <Image
          src="/icons/logo2-mono.svg"
          alt=""
          fill
          className="object-contain object-left"
        />
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-[#9e2a2b] font-medium tracking-wide uppercase text-sm">
                Online German Tutoring
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-foreground leading-tight text-balance">
                Learn German with <span className="text-primary">Confidence</span> and Joy
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-lg leading-relaxed">
                Online classes and personalised 1-on-1 lessons designed to help you speak, read, and think in German naturally. From your first &quot;Hallo&quot; to fluent conversations.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 px-8 py-6 text-base font-medium"
              >
                Book a 1-to-1
              </Button>
              <a href="/#courses">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="rounded-xl border-2 border-foreground/20 hover:bg-foreground/5 px-8 py-6 text-base font-medium"
                >
                  View Courses
                </Button>
              </a>
            </div>
            
            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">200+</p>
                <p className="text-muted-foreground text-sm">Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">6+</p>
                <p className="text-muted-foreground text-sm">Years Teaching</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">A1–B1</p>
                <p className="text-muted-foreground text-sm">Levels</p>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/30 rounded-full blur-3xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10">
                <Image
                  src="/images/ayushi-hero.jpg"
                  alt="Ayushi - German Seekho"
                  width={500}
                  height={600}
                  className="object-cover"
                  priority
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#d4b24c]/20 to-transparent" />
              </div>
              
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-xl shadow-foreground/10 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-lg">🇩🇪</span>
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Ayushi Garg</p>
                    <p className="text-muted-foreground text-xs">German Tutor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
