"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface Course {
  id: string;
  name: string;
  level: string;
  description: string;
  features: string[];
  price: string;
  thumbnail_url: string;
}

const courses: Course[] = [
  {
    id: "beginner",
    name: "A1-A2 Combo",
    level: "A1–A2",
    description: "Build a solid foundation in German basics, from greetings to everyday conversations.",
    features: [
      "Essential vocabulary & phrases",
      "Basic grammar structures",
      "Pronunciation coaching",
      "Cultural insights"
    ],
    price: "€35",
    thumbnail_url: "/images/course-beginner.jpg"
  },
  {
    id: "intermediate",
    name: "A2-B1 Combo",
    level: "A2-B1",
    description: "Expand your skills for work, travel, and deeper conversations in German.",
    features: [
      "Complex grammar mastery",
      "Professional vocabulary",
      "Reading & writing practice",
      "Exam preparation"
    ],
    price: "€45",
    thumbnail_url: "/images/course-intermediate.jpg"
  },
  {
    id: "advanced",
    name: "B1 Course",
    level: "B1",
    description: "Achieve near-native fluency for academic or professional German excellence.",
    features: [
      "Advanced discourse skills",
      "Academic writing",
      "Idiomatic expressions",
      "Business German"
    ],
    price: "€55",
    thumbnail_url: "/images/course-advanced.jpg"
  }
];

export function CourseCards() {
  const router = useRouter();
  const [displayedCourses, setDisplayedCourses] = useState<Course[]>(courses);

  useEffect(() => {
    supabase
      .from("courses")
      .select("*")
      .then(({ data, error }) => {
        if (error || !data || data.length === 0) return;
        setDisplayedCourses(data as Course[]);
      });
  }, []);

  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background gradient glow */}
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-gradient-to-t from-[#d4b24c]/20 to-transparent blur-3xl rounded-full" />
      <div className="absolute top-0 right-1/4 w-[400px] h-[200px] bg-gradient-to-b from-[#d4b24c]/10 to-transparent blur-3xl rounded-full" />
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6 text-balance">
            Choose from our Courses
          </h2>
          {/* <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you&apos;re just starting out or polishing your fluency, find the perfect course to match your goals.
          </p> */}
        </div>
        
        {/* Course Cards - Desktop: horizontal, Mobile: snap scroll */}
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-6 px-6 lg:mx-0 lg:px-0 lg:overflow-visible lg:justify-center">
          {displayedCourses.map((course) => (
            <div
              key={course.id}
              className="flex-shrink-0 w-[280px] sm:w-[300px] snap-center lg:snap-none"
            >
              <div className="bg-card rounded-3xl overflow-hidden shadow-lg shadow-foreground/5 border border-border h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
                {/* Banner Image - 30% height */}
                <div className="relative h-28 overflow-hidden">
                  <Image
                    src={course.thumbnail_url}
                    alt={`${course.name} course`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-white text-3xl font-bold drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
                      {course.name.split(" ")[0]}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex-1 flex flex-col relative">
                  {/* Glow effect from bottom */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-t from-[#d4b24c]/10 to-transparent rounded-full blur-2xl" />
                  
                  <div className="relative z-10 flex-1 flex flex-col">
                    <p className="text-[#9e2a2b] font-bold tracking-wide uppercase text-xs">
                      Live Batch
                    </p>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {course.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {course.description}
                    </p>
                    
                    {/* <ul className="space-y-2 mb-6 flex-1">
                      {course.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-foreground/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul> */}
                    
                    <div className="pt-4 border-t border-border mt-auto">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-2xl font-bold text-foreground">₹{course.price}</span>
                          {/* <span className="text-muted-foreground text-sm"> / hour</span> */}
                        </div>
                      </div>
                      <Button 
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-md shadow-primary/20"
                        onClick={() => router.push(`/booking/${course.id}`)}
                      >
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
