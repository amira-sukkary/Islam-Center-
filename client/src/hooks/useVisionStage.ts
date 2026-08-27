import { useEffect } from "react";

/**
 * يقود انتقال قسم الرؤية والرسالة حسب مسافة التمرير داخل القسم.
 * القسم أطول من الشاشة ومحتواه مثبّت، فالفارق بينهما هو مسافة التمرير الفعلية:
 * في بدايتها تظهر «الرؤية» وحدها، وبعد تجاوز العتبة تصعد «الرسالة» من الأسفل.
 * يُكتب الناتج في `data-vm` على القسم لتتكفل CSS بالباقي.
 */
export function useVisionStage() {
  useEffect(() => {
    const section = document.querySelector<HTMLElement>("[data-vision-stage]");
    if (!section) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      if (travel <= 0) {
        // القسم لا يتجاوز الشاشة (جوال): تُعرض الرسالة دون انتظار تمرير
        section.dataset.vm = "1";
        return;
      }
      const progress = -rect.top / travel;
      section.dataset.vm = progress > 0.35 ? "1" : "0";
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
