'use client';

import { useEffect, useRef, useState } from 'react';

interface LazyVideoProps {
  mp4: string;
  poster?: string;
  className?: string;
}

const listeners = new WeakMap<Element, (isIntersecting: boolean) => void>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          listeners.get(entry.target)?.(entry.isIntersecting);
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );
  }
  return sharedObserver;
}

export default function LazyVideo({ mp4, poster, className }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisibleRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = getSharedObserver();
    if (!observer) {
      setShouldLoad(true);
      return;
    }

    listeners.set(el, (isIntersecting) => {
      isVisibleRef.current = isIntersecting;
      if (isIntersecting) {
        setShouldLoad(true);
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    });

    observer.observe(el);
    return () => {
      observer.unobserve(el);
      listeners.delete(el);
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;
    el.load();
    if (isVisibleRef.current) {
      el.play().catch(() => {});
    }
  }, [shouldLoad, mp4]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      poster={poster}
      preload={shouldLoad ? 'auto' : 'none'}
      className={className}
    >
      {shouldLoad && <source src={mp4} type="video/mp4" />}
    </video>
  );
}
