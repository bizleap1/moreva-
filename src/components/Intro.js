"use client";

import { useEffect, useRef, useState } from "react";

const ENOUGH = 0.42; // share of the film that must be in hand before finishing
const AT_MOST = 4000; // safety fallback if the network is very slow

export default function Intro() {
  const [state, setState] = useState("in");
  const [count, setCount] = useState(0);
  const loaded = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visited =
      sessionStorage.getItem("moreva-intro") === "1" && performance.now() > AT_MOST;

    if (reduced || visited) {
      root.classList.add("is-ready");
      setState("gone");
      return;
    }

    try {
      sessionStorage.setItem("moreva-intro", "1");
    } catch {}
    root.classList.add("is-intro");
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const onProgress = (e) => {
      loaded.current = Math.max(loaded.current, e.detail);
    };
    window.addEventListener("film-progress", onProgress);

    const start = performance.now();
    let shown = 0;
    let raf = 0;
    const timers = [];

    const finish = () => {
      root.classList.remove("is-intro");
      root.classList.add("is-ready");
      setState("out");
      timers.push(setTimeout(() => setState("gone"), 650));
    };

    const frame = (now) => {
      const t = now - start;
      const real =
        t > AT_MOST ? 100 : Math.min(100, (loaded.current / ENOUGH) * 100);
      shown += (real - shown) * 0.24;
      if (real >= 100 && shown > 99.2) shown = 100;
      setCount(Math.floor(shown));
      if (shown >= 100) {
        finish();
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("film-progress", onProgress);
      timers.forEach(clearTimeout);
      root.classList.remove("is-intro");
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div className={`intro${state === "out" ? " is-out" : ""}`} aria-hidden="true">
      <div className="intro-mark">
        <div className="intro-logo">
          <img src="/images/logo.png" alt="MOREVA" width="544" height="120" />
        </div>
        <div className="intro-meta">
          <span className="intro-line">
            <span style={{ transform: `scaleX(${(count / 100).toFixed(3)})` }} />
          </span>
          <span className="intro-count">{String(count).padStart(2, "0")}%</span>
        </div>
      </div>
    </div>
  );
}
