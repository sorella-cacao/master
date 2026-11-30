"use client";

import { useEffect, useState } from "react";

/** Keeps its place on the page but stays hidden until the visitor starts scrolling, then fades in. */
export function ShowOnScroll({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.scrollY > 10) setShown(true);
    };
    check();
    if (shown) return;
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [shown]);

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}
