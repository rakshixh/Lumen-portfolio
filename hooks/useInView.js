"use client";

import { useEffect, useRef, useState } from "react";

export default function useInView(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: options.threshold ?? 0.15, rootMargin: options.rootMargin });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible, options.rootMargin, options.threshold]);

  return [ref, visible];
}
