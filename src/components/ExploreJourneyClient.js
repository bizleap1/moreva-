"use client";

import { useState } from "react";
import Image from "next/image";

const STAGE_ICONS = {
  grow: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 20h10" />
      <path d="M10 20c5.5-2.5.8-6.4 3-10" />
      <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z" />
      <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z" />
    </svg>
  ),
  harvest: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  dry: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  ),
  make: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.29 7 12 12l8.71-5M12 22V12" />
    </svg>
  ),
};

export default function ExploreJourneyClient({ stages = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!stages.length) return null;
  const activeStage = stages[activeIndex] || stages[0];

  return (
    <section className="explore-journey-section" aria-labelledby="explore-journey-heading">
      <div className="wrap explore-section">
        <header className="explore-journey-head">
          <span className="about-kicker">Farm to Finished Product</span>
          <h2 id="explore-journey-heading">From Leaf to Life</h2>
        </header>

        <div className="explore-stepper" role="tablist" aria-label="From Leaf to Life stages">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={stage.id} className="explore-step-item">
                <button
                  type="button"
                  role="tab"
                  id={`explore-step-tab-${idx}`}
                  aria-selected={isActive}
                  aria-controls={`explore-step-panel-${idx}`}
                  className={isActive ? "explore-step-btn is-active" : "explore-step-btn"}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="explore-step-icon">{STAGE_ICONS[stage.id]}</span>
                  <span className="explore-step-label">{stage.label}</span>
                </button>
                {idx < stages.length - 1 && (
                  <span className="explore-step-connector" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>

        <div
          key={activeStage.id}
          id={`explore-step-panel-${activeIndex}`}
          role="tabpanel"
          aria-labelledby={`explore-step-tab-${activeIndex}`}
          className="explore-stage-panel"
        >
          <div className={activeStage.contain ? "explore-stage-media is-contain" : "explore-stage-media"}>
            <Image
              src={activeStage.img}
              width={activeStage.width}
              height={activeStage.height}
              sizes="(max-width: 799px) 100vw, 48vw"
              alt={activeStage.alt}
              priority={activeIndex === 0}
            />
          </div>
          <div className="explore-stage-copy">
            <span className="about-kicker">
              0{activeIndex + 1} · {activeStage.label}
            </span>
            <h3>{activeStage.heading}</h3>
            <p className="explore-stage-summary">{activeStage.summary}</p>
            <p className="explore-stage-detail">{activeStage.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
