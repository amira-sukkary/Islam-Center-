/**
 * اتجاه التصميم: «أفق الاحتواء» — مؤسسية إنسانية عربية معاصرة.
 * الألوان البترولية والذهبية ومسار الرحلة المتدرج يعبّران عن الاحتواء والثبات والفاعلية.
 */
import { type CSSProperties, useState } from "react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Boxes,
  Brain,
  BriefcaseBusiness,
  ChevronLeft,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HandHeart,
  Headphones,
  HeartHandshake,
  Landmark,
  Layers,
  Lightbulb,
  Megaphone,
  Menu,
  MonitorSmartphone,
  Network,
  PackageCheck,
  Repeat,
  Route,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
  X,
} from "lucide-react";

import { useActiveStage } from "@/hooks/useActiveStage";
import { useIconTrace } from "@/hooks/useIconTrace";
import { useReveal } from "@/hooks/useReveal";
import { useStackedPanels } from "@/hooks/useStackedPanels";
import { useVisionStage } from "@/hooks/useVisionStage";

const assets = {
  hero: "/manus-storage/new-muslim-center-hero-men_8b605fa8.jpg",
  care: "/manus-storage/new-muslim-center-care-men_be44c7a2.jpg",
  learning: "/manus-storage/new-muslim-center-learning-men_a8e03828.jpg",
  partnerships: "/manus-storage/new-muslim-center-partnerships_1ec7a7b9.jpg",
  mark: "/manus-storage/new-muslim-center-embrace-mark_f41a4637.png",
  rabwah: "/manus-storage/rabwah-logo_34d78e8a.jpg",
  osoul: "/manus-storage/osoul-white-logo_d47787b2.svg",
};

const orbitIcons = [BookOpen, HandHeart, HeartHandshake, Users, MonitorSmartphone, Sparkles];

const panelImages = [assets.care, assets.learning, assets.partnerships, assets.hero];

const values = [
  { icon: HeartHandshake, title: "الشراكة", text: "تعاون وتنسيق يحقق تكامل الجهود ويضاعف الأثر الإيجابي." },
  { icon: Lightbulb, title: "الابتكار", text: "حلول وأفكار متجددة تواكب الواقع وتطوّر أساليب الخدمة." },
  { icon: Award, title: "الجودة", text: "احترافية ومهنية تركز على نتائج فعّالة ومتينة ومستدامة." },
  { icon: Repeat, title: "المرونة", text: "استجابة ذكية للفرص ومتطلبات الواقع المتجددة." },
  { icon: ShieldCheck, title: "الالتزام", text: "مسؤولية شرعية ووطنية تراعي الأنظمة ومتطلبات الحوكمة." },
];

const levels = [
  {
    number: "01",
    image: assets.care,
    alt: "جلسة إرشادية للرجال تراعي الخصوصية والدعم",
    title: "الاحتواء والتثبيت",
    label: "الرعاية العاجلة",
    text: "تثبيت دخول المهتدي الجديد في الإسلام، وكسر عزلته، ومعالجة التحديات النفسية والاجتماعية عبر توفير بيئة آمنة وصحبة صالحة.",
  },
  {
    number: "02",
    image: assets.learning,
    alt: "بيئة تعليمية حديثة للرجال ومصاحبة معرفية",
    title: "البناء والتمكين",
    label: "التوجيه العملي",
    text: "تيسير تعلم أركان الإيمان والعبادات اليومية بشكل متدرج، عبر أدوات ذكية ومبادرات نوعية وكوادر متخصصة.",
  },
  {
    number: "03",
    image: assets.hero,
    alt: "لقاء استقبال وتعليم للرجال في بيئة حاضنة للمسلمين الجدد",
    title: "الاستقرار والفاعلية",
    label: "الأثر المستدام",
    text: "تحقيق الاندماج الإيجابي للمسلم في مجتمعه مع الحفاظ على قيمه، وتحويله من متلقٍ للرعاية إلى عضو فاعل.",
  },
];

const fields = [
  { icon: Search, title: "الدعم البحثي", sector: "توفير وبناء الأبحاث المعنية بالمسلم الجديد، ورصد الاحتياجات الميدانية ودراسة أسباب الثبات والارتداد.", individual: "توفير الأبحاث المعنية بالإجابة على استفسارات المسلم الجديد، أو الإحالة لذوي الاختصاص." },
  { icon: Headphones, title: "الدعم الاستشاري", sector: "بناء الأدلة الإجرائية والخطط الاستراتيجية وتقديم الاستشارات لجهات رعاية المهتدين.", individual: "تقديم استشارات تخصصية نفسية واجتماعية للمسلم الجديد، أو الإحالة لذوي الاختصاص." },
  { icon: Lightbulb, title: "الدعم الابتكاري", sector: "إطلاق معامل الابتكار لتوليد أفكار نوعية في وسائل تعريف الإسلام وتثبيت المهتدين.", individual: "إشراك المسلمين الجدد في معامل ابتكار لحلول مشكلاتهم أو مشكلات مجتمعهم." },
  { icon: BriefcaseBusiness, title: "دعم المشاريع", sector: "حضانة المبادرات الناشئة وتسريع المنصات والشركات غير الربحية المعنية بالمهتدين.", individual: "دعم مبادرات نخبة المسلمين الجدد التي تخدم مجتمعاتهم." },
  { icon: MonitorSmartphone, title: "الدعم التقني", sector: "تطوير الأنظمة البرمجية ومنصات التعليم والمتابعة الإلكترونية للجهات.", individual: "توفير تطبيقات ذكية ومساعدين رقميين للمرافقة والتعليم على مدار الساعة." },
  { icon: PackageCheck, title: "الدعم اللوجستي", sector: "تجهيز المقرات والمعارض والفعاليات الدعوية بأعلى المعايير المهنية.", individual: "توفير وتوصيل الاحتياجات المادية، ومنها صندوق المسلم الجديد، لتعزيز شعور الانتماء." },
  { icon: GraduationCap, title: "الدعم التدريبي", sector: "تأهيل الدعاة والمرافقين على مهارات التعامل مع المسلم الجديد ومعرفة احتياجاته وفنون الاحتواء.", individual: "تقديم برامج تدريبية مهارية تعزز الثقة بالنفس وبناء الهوية الإسلامية الجديدة." },
  { icon: Megaphone, title: "الدعم التسويقي", sector: "صياغة الصورة الذهنية للمشاريع الدعوية وإبراز قصص النجاح للمانحين والمجتمع.", individual: "تقديم محتوى دعوي وجمالي يناسب لغة المسلم الجديد وثقافته." },
];

const initiatives = [
  { icon: Brain, title: "وحدة دراسات وبحوث المسلم الجديد", text: "منصة ومحرك معرفي لرسم الرؤى الاستراتيجية، وإصدار الأدلة المعيارية، وإجراء البحوث الميدانية." },
  { icon: HandHeart, title: "مجلس استقبال ورعاية المهتدين", text: "منصة واقعية وافتراضية للاحتواء، تشرف على الاستفسارات وتقدم الاستشارات النفسية والاجتماعية." },
  { icon: Sparkles, title: "نادي ومعرض «إشراق» التفاعلي", text: "بيئة اتصالية تستخدم أدوات العرض الحديثة وتوفر محتوى دعويًا وجماليًا ومكتبة إهداء نوعية." },
  { icon: BookOpen, title: "أكاديمية المسلم الجديد (إشراق)", text: "منظومة تعليمية متدرجة، واقعية وافتراضية، تتضمن برنامج 30 يومًا ومرحلة 90 يومًا ومسار السنة الأولى." },
  { icon: Boxes, title: "مكتب مشاريع المسلم الجديد", text: "وحدة إدارية لتأسيس المشاريع النوعية وحضانة المبادرات الناشئة وتسريع المنصات غير الربحية." },
  { icon: Network, title: "رابطة الجهات المعنية بالمسلم الجديد", text: "وحدة تنسيقية لبناء التحالفات الاستراتيجية وتبادل الخبرات وتوحيد جهود القطاع." },
  { icon: Store, title: "متجر المسلم الجديد", text: "منصة توفر للمهتدين احتياجاتهم الشعائرية والتعليمية، وتدير هدايا صندوق المسلم الجديد." },
  { icon: MonitorSmartphone, title: "منصة المصاحبة الذكية", text: "مساعد رقمي متطور يوفر مرافقة وإجابات فورية على مدار الساعة وبلغات متعددة." },
];

/**
 * إحصاءات الهيرو مشتقة مباشرة من بيانات الصفحة أعلاه،
 * فلا تتعارض الأرقام مع المحتوى المعروض ولا تحتاج تحديثًا يدويًا.
 */
const heroStats = [
  { icon: Layers, value: String(fields.length), label: "مجالات دعم متكاملة" },
  { icon: Route, value: String(levels.length), label: "مستويات للعناية" },
  { icon: Sparkles, value: String(initiatives.length), label: "مكونات ومبادرات كبرى" },
  { icon: ShieldCheck, value: String(values.length), label: "قيم مؤسسية حاكمة" },
];

const aboutCards = [
  { icon: Compass, title: "دراسات وتوجيهات استراتيجية", text: "دراسات متخصصة وتوجيهات استراتيجية تدعم بناء مبادرات مؤثرة ومستدامة." },
  { icon: HandHeart, title: "خدمات تعليمية ونفسية واجتماعية", text: "برامج وخدمات متكاملة تدعم تعليمه واستقراره النفسي وتفاعله الاجتماعي." },
  { icon: MonitorSmartphone, title: "مصاحبة واقعية وافتراضية ذكية", text: "مرافقة شخصية وبرامج ذكية تراعي احتياجاته في كل مرحلة من رحلته." },
];

function SectionTitle({ eyebrow, title, text, centered = false }: { eyebrow: string; title: string; text?: string; centered?: boolean }) {
  return (
    <div className={`section-title ${centered ? "is-centered" : ""}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-lead">{text}</p>}
    </div>
  );
}

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  useReveal();
  useIconTrace();
  useStackedPanels();
  useVisionStage();
  const { active: activeLevel, goToStage } = useActiveStage();
  const closeMenu = () => setMobileOpen(false);

  return (
    <div className="site-shell" dir="rtl">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="العودة إلى بداية الصفحة">
          <img src={assets.mark} alt="رمز مركز المسلم الجديد" />
          <span><strong>مركز</strong> المسلم الجديد</span>
        </a>
        <nav className="desktop-nav" aria-label="التنقل الرئيسي">
          <a href="#about">عن المركز</a>
          <a href="#journey">مسارات الرعاية</a>
          <a href="#fields">مجالات العمل</a>
          <a href="#initiatives">المبادرات</a>
          <a href="#partnerships">الشراكات</a>
        </nav>
        <div className="header-partners" aria-label="شعارات الشركاء">
          <img className="rabwah-logo" src={assets.rabwah} alt="شعار ربوة" />
          <span aria-hidden="true" />
          <img className="osoul-logo" src={assets.osoul} alt="شعار جمعية أصول" />
        </div>
        <a className="nav-cta" href="#partnerships">كن شريكًا في الرعاية <ArrowLeft size={16} /></a>
        <button className="menu-toggle" type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label="فتح قائمة التنقل">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="قائمة التنقل على الجوال">
          {[["عن المركز", "#about"], ["مسارات الرعاية", "#journey"], ["مجالات العمل", "#fields"], ["المبادرات", "#initiatives"], ["الشراكات", "#partnerships"]].map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>{label}<ChevronLeft size={18} /></a>
          ))}
        </nav>
      )}

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-decor" aria-hidden="true">
            <span className="decor-arc decor-arc-a" />
            <span className="decor-arc decor-arc-b" />
            <span className="decor-dots" />
            <span className="decor-dot decor-dot-a" />
            <span className="decor-dot decor-dot-b" />
          </div>

          <div className="hero-grid">
            <div className="hero-content reveal">
              <p className="eyebrow"><span />رعاية المسلم الجديد</p>
              <h1 id="hero-title">مرافقة المسلم الجديد<br />من لحظة الشهادة<br />إلى <span className="hero-accent">مرحلة الثبات</span></h1>
              <p className="hero-lead">من خلال برامج تعليمية متدرجة، وبيئة حاضنة، وأدوات ابتكارية، تدار بواسطة كفاءات مؤهلة تحقق أثرًا في بناء هوية إسلامية راسخة وفاعلة في المجتمع.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#journey">استعرض مستويات العناية <ArrowLeft size={18} /></a>
                <a className="button button-outline" href="#about"><Compass size={18} /> عن المركز</a>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="hero-stage">
                <figure className="hero-frame">
                  <img src={assets.hero} alt="لقاء استقبال وتعليم للرجال في بيئة حاضنة للمسلمين الجدد" width={1920} height={1080} fetchPriority="high" decoding="async" />
                </figure>
                <figure className="hero-inset">
                  <img src={assets.learning} alt="بيئة تعليمية حديثة للرجال ومصاحبة معرفية" loading="lazy" decoding="async" />
                </figure>
              </div>
              <div className="hero-note">
                <span className="hero-note-icon"><Sparkles size={21} /></span>
                <p><strong>رؤيتنا</strong>المرجِع الأول في تقديم منظومة الخدمات للمسلم الجديد</p>
              </div>
            </div>
          </div>

          <dl className="hero-stats reveal">
            {heroStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div className="hero-stat" key={stat.label}>
                  <Icon className="hero-stat-icon" size={20} strokeWidth={1.5} aria-hidden="true" />
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-decor" aria-hidden="true">
            <span className="about-pattern" />
            <span className="about-arc about-arc-a" />
            <span className="about-arc about-arc-b" />
            <span className="about-dots" />
          </div>

          <div className="about-grid">
            <div className="about-head reveal">
              <p className="eyebrow"><span />عن المركز</p>
              <h2 id="about-title">بيت خبرة متعدد الخدمات<br />لرعاية المسلم الجديد.</h2>
              <p>مركز المسلم الجديد بيت خبرة متعدد الخدمات؛ يُعنى باحتضان المسلم الجديد عبر منظومة متكاملة من الدراسات والتوجهات الاستراتيجية، والخدمات التعليمية والنفسية والاجتماعية.</p>
              <p>ويزوّده بالأدوات والمعارف التي تعينه على فهم الإسلام وتجاوز تحديات البدايات، عبر مسارات زمنية مدروسة ومصاحبة مستمرة.</p>
              <div className="about-divider" aria-hidden="true"><i /><span /><i /></div>
            </div>

            <div className="about-visual reveal">
              <figure className="about-arch">
                <img src={assets.care} alt="جلسة إرشادية للرجال تراعي الخصوصية والدعم" loading="lazy" decoding="async" />
              </figure>
              <div className="about-note">
                <span className="about-note-icon"><HeartHandshake size={20} /></span>
                <p>مرافقة تمتد من<br /><strong>لحظة الشهادة إلى مرحلة الثبات</strong></p>
              </div>
            </div>

            <div className="about-cards reveal">
              {aboutCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article className="about-card" key={card.title}>
                    <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                );
              })}
            </div>

            <div className="about-cta reveal">
              <a href="#journey">تعرّف على منهجية الرعاية <ArrowLeft size={17} /></a>
            </div>
          </div>
        </section>

        <section className="vision-message" aria-label="الرؤية والرسالة" data-vision-stage data-vm="0">
          <div className="vm-sticky">
          <div className="vm-grid">
            <div className="vm-col vm-vision reveal">
            <span className="vm-num reveal" aria-hidden="true">01</span>
            <p className="vm-label reveal">الرؤية</p>
            <p className="vm-lead reveal">أن نكون المرجع الأول في تقديم منظومة متكاملة ورائدة لخدمات المسلم الجديد،</p>
            <p className="vm-body reveal">تُسهم في بناء تجربة مستقرة ومطمئنة منذ بداية رحلته، عبر رعاية نوعية وشراكات فاعلة وتقنية حديثة، بما يدعم تمكينه واندماجه الإيجابي، ويجعل المركز نموذجًا موثوقًا محليًا وإقليميًا.</p>
          </div>

            <div className="vm-col vm-mission reveal">
            <span className="vm-num reveal" aria-hidden="true">02</span>
            <p className="vm-label reveal">الرسالة</p>
            <p className="vm-lead reveal">مركز متخصص يُعنى برعاية المسلم الجديد عبر منظومة متكاملة من الخدمات،</p>
            <p className="vm-body reveal">تشمل التأصيل العلمي، والدعم النفسي والاجتماعي، والتمكين الثقافي، بشراكات فاعلة، وفريق مؤهل، وتقنية حديثة؛ لنكون عونًا له على الاستقرار والاندماج، والمساهمة في بناء مجتمع واعٍ متماسك.</p>
          </div>
          </div>
          </div>
        </section>

        <section className="values" aria-labelledby="values-title">
          <div className="values-stage">
            <img className="values-bg" src={assets.learning} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="values-overlay" aria-hidden="true" />
            <div className="values-inner">
              <div className="section-title is-centered values-head reveal">
                <p className="eyebrow"><span />قيم المركز</p>
                <div className="values-divider" aria-hidden="true"><i /><span /><i /></div>
                <h2 id="values-title">الشراكة والابتكار والجودة والمرونة والالتزام.</h2>
                <p className="section-lead">قيمٌ تحكم تقديم الخدمات وتكامل الجهود وتطوير أساليب العمل.</p>
              </div>
              <ol className="values-track reveal">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <li className={`value${index === 2 ? " is-focal" : ""}`} key={value.title}>
                      <span className="value-number">0{index + 1}</span>
                      <Icon className="value-icon" size={30} strokeWidth={1.4} aria-hidden="true" />
                      <h3>{value.title}</h3>
                      <p>{value.text}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section id="journey" className="journey" aria-labelledby="journey-title">
          <div className="journey-top">
            <div className="section-title is-centered">
              <p className="eyebrow"><span />مستويات العناية وأهدافها</p>
              <h2 id="journey-title">المسار المنطقي لأهداف المسلم الجديد.</h2>
              <p className="section-lead">ثلاثة مستويات مركزة: الاحتواء والتثبيت، والبناء والتمكين، والاستقرار والفاعلية.</p>
            </div>
          </div>

          <div className="journey-scroll">
            <div className="journey-markers" aria-hidden="true">
              {levels.map((level, index) => (
                <span data-stage-marker={index} key={level.number} />
              ))}
            </div>

            <div className="journey-sticky">
              <div className="journey-grid">
                <div className="journey-side">
                  <p className="journey-caption">المسار المتدرج<br /><strong>من لحظة الشهادة إلى مرحلة الثبات</strong></p>
                  <ol className="journey-steps">
                  <span className="steps-rail" aria-hidden="true">
                    <span className="steps-rail-fill" style={{ height: `${(activeLevel / (levels.length - 1)) * 100}%` }} />
                  </span>
                  {levels.map((level, index) => (
                    <li className={`journey-step${index === activeLevel ? " is-active" : ""}${index < activeLevel ? " is-done" : ""}`} key={level.number}>
                      <button type="button" onClick={() => goToStage(index)} aria-current={index === activeLevel ? "step" : undefined}>
                        <span className="step-dot" aria-hidden="true">{level.number}</span>
                        <span className="step-text">
                          <span className="step-label">{level.number} {level.label}</span>
                          <span className="step-title">{level.title}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                  </ol>
                </div>

                <div className="journey-panel">
                  {levels.map((level, index) => (
                    <article className={`journey-stage${index === activeLevel ? " is-active" : ""}`} key={level.number}>
                      <figure className="stage-figure">
                        <img src={level.image} alt={level.alt} loading="lazy" decoding="async" />
                      </figure>
                      <div className="stage-copy">
                        <span className="stage-bignum" aria-hidden="true">{level.number}</span>
                        <span className="stage-num">{level.number}</span>
                        <p className="stage-label">{level.label}</p>
                        <h3>{level.title}</h3>
                        <p className="stage-text">{level.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="fields" className="fields" aria-labelledby="fields-title">
          <div className="fields-head reveal">
            <p className="eyebrow"><span />مجالات عمل المركز</p>
            <h2 id="fields-title">خدمة القطاع والجهات المعنية، وخدمة مباشرة للمسلم الجديد.</h2>
            <p className="section-lead">يقدم المركز خدماته للقطاع والجهات المعنية، كما يقدم الخدمة المباشرة للمسلم الجديد.</p>
            <div className="fields-legend"><span><i className="sector-dot" />للجهات والقطاع</span><span><i className="individual-dot" />للمسلم الجديد</span></div>
          </div>

          <ol className="fields-stack">
            {fields.map((field, index) => {
              const Icon = field.icon;
              return (
                <li className="field-panel" data-panel={index} style={{ "--i": index } as CSSProperties} key={field.title}>
                  <article className="field-panel-inner">
                    <div className="field-panel-body">
                      <div className="field-panel-top">
                        <span className="field-panel-icon" aria-hidden="true"><Icon size={23} strokeWidth={1.4} /></span>
                        <h3>{field.title}</h3>
                        <span className="field-panel-index" aria-hidden="true">{`0${index + 1}`}</span>
                      </div>
                      <div className="field-panel-split">
                        <div className="field-block field-sector">
                          <p className="field-block-label"><i className="sector-dot" />للجهات</p>
                          <p>{field.sector}</p>
                        </div>
                        <div className="field-block field-individual">
                          <p className="field-block-label"><i className="individual-dot" />للمسلم الجديد</p>
                          <p>{field.individual}</p>
                        </div>
                      </div>
                    </div>
                    <figure className="field-panel-media">
                      <img src={panelImages[index % panelImages.length]} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                    </figure>
                  </article>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="initiatives" className="initiatives" aria-labelledby="initiatives-title">
          <div className="initiatives-intro reveal">
            <p className="eyebrow"><span />مكونات المركز ومبادراته الكبرى</p>
            <h2 id="initiatives-title">مكونات ومبادرات متكاملة لخدمة المسلم الجديد.</h2>
            <p className="initiatives-lead">تضم منظومة المركز مكونات ومبادرات تجمع بين الدراسات والرعاية والتعليم والمشاريع والتقنية والشراكات.</p>
          </div>


          <span className="initiatives-rule reveal" aria-hidden="true" />

          <ul className="initiative-grid">
            {initiatives.map((initiative, index) => {
              const Icon = initiative.icon;
              return (
                <li className="initiative-item reveal" style={{ "--i": index } as CSSProperties} key={initiative.title}>
                  <Icon className="initiative-icon" size={56} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{initiative.title}</h3>
                  <p>{initiative.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="partnerships" className="partnerships" aria-labelledby="partnerships-title">
          <div className="partnership-panel reveal">
            <img className="partnership-bg" src={assets.partnerships} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div className="partnership-overlay" aria-hidden="true" />
            <div className="partnership-content">
              <p className="eyebrow light reveal"><span />الشراكات التكاملية<span /></p>
              <h2 id="partnerships-title" className="reveal">توحيد الجهود،<br />وتكامل الخدمات.</h2>
              <p className="partnership-lead reveal">بناء شراكات تكاملية وعقد تحالفات استراتيجية مع الجهات الحكومية والأهلية والمانحة؛ لتوحيد الجهود وتكامل الخدمات المقدمة للمسلم الجديد.</p>
              <ul className="audience-list">
                <li className="reveal"><Landmark size={30} strokeWidth={1.4} aria-hidden="true" />الجهات غير الربحية المتخصصة</li>
                <li className="reveal"><Users size={30} strokeWidth={1.4} aria-hidden="true" />المؤسسات ذات العلاقة</li>
                <li className="reveal"><Network size={30} strokeWidth={1.4} aria-hidden="true" />الفرق التطوعية والمشاريع الرقمية</li>
              </ul>
              <a className="button button-gold reveal" href="#top">كن شريكًا في الرعاية <ArrowLeft size={18} /></a>
            </div>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <img className="closing-mark reveal" src={assets.mark} alt="" aria-hidden="true" />
          <p className="eyebrow reveal"><span />مركز المسلم الجديد<span /></p>
          <h2 id="closing-title" className="reveal">مرافقة المسلم الجديد<br /><span className="closing-emphasis">من لحظة الشهادة إلى مرحلة الثبات.</span></h2>
          <p className="closing-lead reveal">منظومة متكاملة تجمع التأصيل العلمي والدعم النفسي والاجتماعي والتمكين التقني.</p>
          <a className="button button-primary reveal" href="#fields">استعرض مجالات عمل المركز <ArrowLeft size={18} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-stage">
          <div className="footer-orbit reveal" aria-hidden="true">
            <span className="orbit-path" />
            <span className="orbit-track">
              {Array.from({ length: 18 }, (_, index) => {
                const Icon = orbitIcons[index % orbitIcons.length];
                return (
                  <span className="orbit-chip" style={{ "--a": `${index * 20}deg`, "--i": index % orbitIcons.length } as CSSProperties} key={index}>
                    <span className="orbit-chip-inner"><Icon size={22} strokeWidth={1.5} /></span>
                  </span>
                );
              })}
            </span>
          </div>

          <span className="footer-arc" aria-hidden="true" />

          <div className="footer-panel reveal">
            <div className="footer-panel-top">
              <a className="brand footer-brand" href="#top"><img src={assets.mark} alt="رمز مركز المسلم الجديد" /><span><strong>مركز</strong> المسلم الجديد</span></a>
              <div className="footer-partners" aria-label="شعارات الشركاء">
                <img className="rabwah-logo" src={assets.rabwah} alt="شعار ربوة" />
                <img className="osoul-logo" src={assets.osoul} alt="شعار جمعية أصول" />
              </div>
            </div>
            <p>مركز متخصص يُعنى برعاية المسلم الجديد عبر منظومة متكاملة من الخدمات.</p>
            <span className="copyright">© مركز المسلم الجديد</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
