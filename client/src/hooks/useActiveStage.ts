import { useEffect, useState } from "react";

/**
 * يحدد المرحلة النشطة في المسار المتدرج اعتمادًا على موضع التمرير.
 * يراقب علامات `[data-stage-marker]` ويعتبر النشطة هي التي تعبر منتصف الشاشة،
 * دون اعتراض تمرير المستخدم. على الشاشات الصغيرة تكون العلامات مخفية،
 * فتبقى كل المراحل ظاهرة في تدفق رأسي طبيعي.
 */
export function useActiveStage() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const markers = Array.from(document.querySelectorAll<HTMLElement>("[data-stage-marker]"));
    if (markers.length === 0 || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-stage-marker"));
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );

    for (const marker of markers) observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  const goToStage = (index: number) => {
    document.querySelector(`[data-stage-marker="${index}"]`)?.scrollIntoView({ block: "center" });
  };

  return { active, goToStage };
}
