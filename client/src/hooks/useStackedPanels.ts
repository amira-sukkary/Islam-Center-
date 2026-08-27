import { useEffect } from "react";

/**
 * يحدد اللوحة العلوية في المكدّس أثناء التمرير ويمنحها الصنف `is-active`.
 * اللوحات تتراكب عبر `position: sticky`، فالنشطة هي آخر لوحة تجاوز أعلاها منتصف الشاشة.
 * يعدّل الأصناف مباشرة على DOM بدل حالة React حتى لا يُعاد بناء اللوحات مع كل إطار تمرير.
 */
export function useStackedPanels() {
  useEffect(() => {
    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
    if (panels.length === 0) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight / 2;
      let topmost = 0;
      for (let i = 0; i < panels.length; i += 1) {
        if (panels[i].getBoundingClientRect().top <= line) topmost = i;
      }
      for (let i = 0; i < panels.length; i += 1) {
        panels[i].classList.toggle("is-active", i === topmost);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
