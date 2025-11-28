import React, { useState, useCallback, useEffect } from "react";
import LightboxModal from "./LightboxModal";
import "./gallery.css";

const sampleProjects = [
  { src: "/images/project1.jpg", alt: "Project 1 - interactive map", caption: "Interactive Map — Team A" },
  { src: "/images/project2.jpg", alt: "Project 2 - data viz dashboard", caption: "Data Viz Dashboard — Team B" },
  { src: "/images/project3.jpg", alt: "Project 3 - portfolio site", caption: "Portfolio Site — Team C" },
  { src: "/images/project4.jpg", alt: "Project 4 - robotics", caption: "Robotics — Team D" },
  { src: "/images/project5.jpg", alt: "Project 5 - ML model", caption: "ML Model — Team E" },
  { src: "/images/project6.jpg", alt: "Project 6 - AR demo", caption: "AR Demo — Team F" },
];

export default function Gallery({ projects = sampleProjects }) {
  const [index, setIndex] = useState(-1);

  const open = useCallback((i) => setIndex(i), []);
  const close = useCallback(() => setIndex(-1), []);
  const prev = useCallback(() => setIndex(i => (i <= 0 ? projects.length - 1 : i - 1)), [projects.length]);
  const next = useCallback(() => setIndex(i => (i >= projects.length - 1 ? 0 : i + 1)), [projects.length]);

  /* trap key events globally when open */
  useEffect(() => {
    function onKey(e) {
      if(index === -1) return;
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowLeft') prev();
      if(e.key === 'ArrowRight') next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, close, prev, next]);

  return (
    <div className="gallery-wrapper">
      <h2 className="section-title">Student Projects</h2>
      <div className="grid">
        {projects.map((p, i) => (
          <figure
            key={i}
            className="card"
            tabIndex={0}
            onClick={() => open(i)}
            onKeyDown={(e) => { if(e.key === "Enter" || e.key === " ") open(i); }}
            aria-label={`Open ${p.caption || p.alt}`}
          >
            <img src={p.src} alt={p.alt} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      {index >= 0 && (
        <LightboxModal
          project={projects[index]}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  );
}
