import React, { useState, useEffect, useCallback, useRef } from "react";
import "./App.css";

// Online student project images
const projects = [
  {
    src: "https://images.unsplash.com/photo-1581091870627-3d9cdd80f5f9?w=800",
    alt: "Robotics Project",
    caption: "Robotics Prototype — Team A",
  },
  {
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    alt: "AI & Machine Learning",
    caption: "Machine Learning Model — Team B",
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    alt: "Web Development",
    caption: "Portfolio Website — Team C",
  },
  {
    src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=800",
    alt: "Mobile App UI",
    caption: "Mobile Application Design — Team D",
  },
  {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
    alt: "Team Collaboration",
    caption: "Collaboration Dashboard — Team E",
  },
  {
    src: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800",
    alt: "AR Project",
    caption: "AR Interactive Demo — Team F",
  },
];

export default function App() {
  const [index, setIndex] = useState(-1); // -1 = modal closed
  const closeBtnRef = useRef(null);

  const open = useCallback((i) => setIndex(i), []);
  const close = useCallback(() => setIndex(-1), []);

  const prev = useCallback(() => {
    setIndex((i) => (i <= 0 ? projects.length - 1 : i - 1));
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i >= projects.length - 1 ? 0 : i + 1));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    if (index === -1) return;

    const handleKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [index, close, prev, next]);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (index === -1) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    setTimeout(() => closeBtnRef.current?.focus(), 50);
  }, [index]);

  return (
    <div className="gallery-wrapper">
      <h1 className="title">Student Projects Gallery</h1>

      <section className="grid">
        {projects.map((p, i) => (
          <figure
            key={i}
            className="card"
            onClick={() => open(i)}
          >
            <img src={p.src} alt={p.alt} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </section>

      {/* Modal */}
      {index >= 0 && (
        <div className="modal-backdrop" onClick={close}>
          <button
            ref={closeBtnRef}
            className="modal-close"
            onClick={close}
          >
            ✕
          </button>

          <button className="modal-nav modal-prev" onClick={(e) => { e.stopPropagation(); prev(); }}>
            ‹
          </button>

          <div className="modal-content">
            <img src={projects[index].src} alt={projects[index].alt} />
            <p className="modal-caption">{projects[index].caption}</p>
          </div>

          <button className="modal-nav modal-next" onClick={(e) => { e.stopPropagation(); next(); }}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}
