"use client";

import { useEffect, useRef, useState } from "react";

export function SeatViewFrame() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1150);

  useEffect(() => {
    let observer: ResizeObserver | null = null;
    let timer = 0;

    function measure() {
      const doc = ref.current?.contentDocument;
      if (!doc?.body) return;
      const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight);
      if (h > 400) setHeight(h + 8);
    }

    function setup() {
      const doc = ref.current?.contentDocument;
      if (!doc?.body) return;
      measure();
      observer?.disconnect();
      observer = new ResizeObserver(measure);
      observer.observe(doc.body);
      window.clearInterval(timer);
      timer = window.setInterval(measure, 1500);
    }

    const frame = ref.current;
    frame?.addEventListener("load", setup);
    setup();
    return () => {
      frame?.removeEventListener("load", setup);
      observer?.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <iframe
      ref={ref}
      src="/seat-view/index.html"
      title="영화관 좌석 시야 시뮬레이션"
      className="w-full rounded-xl border border-black/10"
      style={{ height }}
      scrolling="no"
      allowFullScreen
    />
  );
}
