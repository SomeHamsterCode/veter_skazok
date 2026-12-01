import { useEffect, useRef } from "react";

/** Fixed ambient background: drifting soft purple lights + a glow following the cursor. */
export function Ambient() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let cx = x;
    let cy = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const tick = () => {
      cx += (x - cx) * 0.06;
      cy += (y - cy) * 0.06;
      if (glow.current) {
        glow.current.style.transform = `translate3d(${cx - 250}px, ${cy - 250}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#faf7ff] to-[#f1eaff]" />
      <div className="animate-float-a absolute -left-[10vw] -top-[10vh] h-[55vw] max-h-[700px] w-[55vw] max-w-[700px] rounded-full bg-violet-300/40 blur-[110px]" />
      <div className="animate-float-b absolute -right-[10vw] top-[20vh] h-[50vw] max-h-[650px] w-[50vw] max-w-[650px] rounded-full bg-fuchsia-300/30 blur-[120px]" />
      <div className="animate-float-c absolute -bottom-[15vh] left-[25vw] h-[45vw] max-h-[600px] w-[45vw] max-w-[600px] rounded-full bg-indigo-300/30 blur-[120px]" />
      <div
        ref={glow}
        className="absolute left-0 top-0 hidden h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.35),transparent_65%)] will-change-transform md:block"
      />
    </div>
  );
}
