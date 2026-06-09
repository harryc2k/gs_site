"use client";

import { useState } from "react";
import { Pencil, GraduationCap } from "lucide-react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CourseCards } from "@/components/course-cards";
import { About } from "@/components/about";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { defaultContactData } from "@/components/contact";
import { Footer } from "@/components/footer";
import { defaultFooterData } from "@/components/footer";
import EditableField from "@/components/core/editablefield";

export default function Home() {
  // TODO: replace with Supabase auth session check e.g. session?.user?.role === "admin"
  const isAdmin = true;
  const [editMode, setEditMode] = useState(true);

  const canEdit = isAdmin && editMode;

  const ADMIN_BAR_HEIGHT = 50;

  return (
    <main className="min-h-screen bg-background">
      {isAdmin && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: ADMIN_BAR_HEIGHT,
          backgroundColor: "#2563eb",
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
        }}>
          <div style={{
            width: "100%",
            maxWidth: "1200px",
            padding: "8px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <span style={{ color: "white", fontWeight: 700, fontSize: "18px", letterSpacing: "0.02em" }}>
              Admin mode
            </span>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => setEditMode((prev) => !prev)}
                aria-label="Toggle edit mode"
                title={editMode ? "Disable edit mode" : "Enable edit mode"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: editMode ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)",
                  transition: "background-color 0.15s ease",
                }}
              >
                <Pencil size={16} color="white" strokeWidth={2} />
              </button>
              <button
                aria-label="Course management"
                title="Course management"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "rgba(255,255,255,0.1)",
                  transition: "background-color 0.15s ease",
                }}
              >
                <GraduationCap size={16} color="white" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}

      <Header topOffset={isAdmin ? ADMIN_BAR_HEIGHT : 0} />
      <div className="pt-16 lg:pt-20" style={{ paddingTop: isAdmin ? `calc(5rem + ${ADMIN_BAR_HEIGHT}px)` : undefined }}>
        <Hero />
        <section id="courses">
          <CourseCards />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="contact">
          <EditableField
            id="contact"
            data={defaultContactData}
            canEdit={canEdit}
            component={Contact}
            componentProps={{ data: defaultContactData }}
          />
        </section>
      </div>
      <EditableField
        id="footer"
        data={defaultFooterData}
        canEdit={canEdit}
        component={Footer}
        componentProps={{ data: defaultFooterData }}
      />
    </main>
  );
}
