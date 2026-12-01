import { useEffect, useRef, useState } from "react";

export type Route =
  | { name: "home" }
  | { name: "catalog" }
  | { name: "painting"; id: number }
  | { name: "about" }
  | { name: "delivery" }
  | { name: "contacts" };

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#\/?/, "").split("?")[0];
  const [first, second] = path.split("/");
  switch (first) {
    case "catalog":
      return { name: "catalog" };
    case "painting": {
      const id = parseInt(second, 10);
      return Number.isFinite(id) ? { name: "painting", id } : { name: "catalog" };
    }
    case "about":
      return { name: "about" };
    case "delivery":
      return { name: "delivery" };
    case "contacts":
      return { name: "contacts" };
    default:
      return { name: "home" };
  }
}

export function useRoute(): Route {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => {
      setHash(window.location.hash);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return parseRoute(hash);
}

export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > offset);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [offset]);
  return scrolled;
}
