import { useEffect } from "react";

/**
 * يضيف الصنف `is-visible` لعناصر `.reveal` عند دخولها إطار العرض،
 * لظهور ناعم دون مكتبات إضافية. يُحترم تفضيل تقليل الحركة.
 */
export function useReveal() {
  useEffect(() => {
    // يُوسم الجذر فور عمل JS؛ فإن لم يعمل تبقى العناصر ظاهرة بدل أن تُخفى نهائيًا
    document.documentElement.classList.add("has-reveal");
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (nodes.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      for (const node of nodes) node.classList.add("is-visible");
      return;
    }

    let observerFired = false;

    const observer = new IntersectionObserver(
      (entries) => {
        observerFired = true;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    for (const node of nodes) observer.observe(node);

    // شبكة أمان: إن لم يعمل المراقب إطلاقًا (تبويب مخفي، بيئة لا ترسم إطارات)
    // تُعرض كل العناصر بدل أن يبقى المحتوى خفيًّا.
    const watchdog = window.setTimeout(() => {
      if (observerFired) return;
      for (const node of nodes) node.classList.add("is-visible");
    }, 2500);

    return () => {
      window.clearTimeout(watchdog);
      observer.disconnect();
    };
  }, []);
}
