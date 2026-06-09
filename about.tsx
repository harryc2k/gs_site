"use client";

import Image from "next/image";

export function About() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-gradient-to-t from-[#d4b24c]/15 to-transparent blur-3xl rounded-full" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/30 rounded-full blur-3xl" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10 aspect-[5/6]">
                <Image
                  src="/images/ayushi-hero.jpg"
                  alt="Ayushi - German Seekho"
                  fill
                  className="object-cover object-center"
                />
                {/* Gradient overlay from bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#d4b24c]/25 to-transparent" />
              </div>
              
              {/* Floating accent */}
              <div className="absolute -bottom-4 -right-4 bg-primary rounded-2xl p-4 shadow-xl shadow-primary/30">
                <p className="text-primary-foreground font-bold text-2xl">6+</p>
                <p className="text-primary-foreground/80 text-xs">Years Teaching</p>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <p className="text-[#9e2a2b] font-medium tracking-wide uppercase text-sm">
              Meet Your Tutor
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground text-balance">
              Hallo, I&apos;m Ayushi!
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.
              </p>
              <p>
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in <span className="text-[#9e2a2b] font-medium">reprehenderit</span> in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
              <p>
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum et dolorum fuga.
              </p>
            </div>
            
            {/* Credentials */}
            <div className="flex flex-wrap gap-3 pt-4">
              <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-medium">
                Ayushi Garg
              </span>
              <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-medium">
                German Linguistics
              </span>
              <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-medium">
                Examiner
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
