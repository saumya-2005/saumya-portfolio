import { useEffect } from "react";

export default function useAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = document.querySelectorAll("section h2, .card");
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        target.style.opacity = "";
        target.animate(
          [{ opacity: 0, transform: "translateY(40px) scale(0.96)" }, { opacity: 1, transform: "none" }],
          { duration: 700, delay: i * 120, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
        );
        observer.unobserve(target);
      });
    }, { threshold: 0.1 });

    items.forEach((el) => { el.style.opacity = "0"; observer.observe(el); });
    return () => { observer.disconnect(); items.forEach((el) => (el.style.opacity = "")); };
  }, []);
}