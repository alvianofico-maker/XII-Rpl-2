import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  useEffect(() => {
    let frameId;
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let releaseTimer;

    const updateScrollMotion = (now) => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;
      const elapsed = Math.max(now - lastTime, 8);
      const velocity = Math.max(-18, Math.min(18, (delta / elapsed) * 16));
      const root = document.documentElement;

      root.style.setProperty("--scroll-velocity", velocity.toFixed(2));
      root.style.setProperty("--scroll-distance", Math.min(Math.abs(delta), 24).toFixed(2));
      root.style.setProperty("--scroll-direction", delta >= 0 ? "1" : "-1");

      lastY = currentY;
      lastTime = now;
      frameId = undefined;
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(() => {
        root.style.setProperty("--scroll-velocity", "0");
        root.style.setProperty("--scroll-distance", "0");
      }, 120);
    };

    const onScroll = () => {
      if (frameId === undefined) {
        frameId = requestAnimationFrame(updateScrollMotion);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frameId);
      clearTimeout(releaseTimer);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0a0518] font-sans text-white selection:bg-violet-500/40">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="scroll-motion-layer" aria-hidden="true">
        <span className="scroll-motion-line scroll-motion-line-left" />
        <span className="scroll-motion-line scroll-motion-line-right" />
         <span className="scroll-motion-spark scroll-motion-spark-one" />
         <span className="scroll-motion-spark scroll-motion-spark-two" />
         <span className="scroll-motion-spark scroll-motion-spark-three" />
         <span className="scroll-motion-sweep scroll-motion-sweep-top" />
         <span className="scroll-motion-sweep scroll-motion-sweep-bottom" />
          <span className="scroll-motion-corner scroll-motion-corner-top" />
          <span className="scroll-motion-corner scroll-motion-corner-bottom" />
      </div>

      <div className="relative">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
