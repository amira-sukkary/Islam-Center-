import { useEffect } from "react";

/**
 * يقيس طول كل مسار داخل أيقونات المبادرات ويحفظه في متغير CSS،
 * ليجري خط متحرك داخل الحد بنفس نسبة الطول لكل شكل، فتتحرك كل الأيقونات بإيقاع واحد.
 * التحريك نفسه في CSS، ويتوقف مع تفضيل تقليل الحركة.
 */
export function useIconTrace() {
  useEffect(() => {
    const parts = Array.from(document.querySelectorAll<SVGGeometryElement>(".initiative-icon > *"));

    for (const part of parts) {
      if (typeof part.getTotalLength !== "function") continue;

      let length = 0;
      try {
        length = part.getTotalLength();
      } catch {
        continue;
      }
      if (!Number.isFinite(length) || length <= 0) continue;

      part.style.setProperty("--trace-len", `${length}px`);
      part.style.setProperty("--trace-on", `${length * 0.84}px`);
      part.style.setProperty("--trace-off", `${length * 0.16}px`);
    }

    // لا داعي لتحريك 46 مسارًا والقسم خارج الشاشة
    const section = document.querySelector(".initiatives");
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) section.classList.toggle("is-tracing", entry.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
}
