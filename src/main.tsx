import { createRoot } from "react-dom/client";
import { useState } from "react";

import {
  ArrowLeft,
  ArrowUpLeft,
  Menu,
  X,
  GraduationCap,
  Plane,
  BookOpen,
  Languages,
  Building2,
  MapPin,
  Landmark,
  Users,
  MessageCircle,
  Newspaper,
  CalendarDays,
  Play,
  ChevronDown,
  Globe2,
  ShieldCheck,
  Compass
} from "lucide-react";

import "./styles.css";

function Logo() {
  return (
    <a
      href="#home"
      className="brand"
      aria-label="MSAR الرئيسية"
    >
      <svg
        viewBox="0 0 560 500"
        width="53"
        height="48"
        aria-hidden="true"
      >
        <path
          d="M42 466 V151
          Q42 123 70 123
          H132 Q148 123 160 137
          L301 304 L236 382
          L137 263 V466 Z"
          fill="#00C493"
        />

        <path
          d="M200 389
          L405 139 Q418 123 437 123
          H490 Q518 123 518 151
          V466 H423 V267
          L269 455 Q256 470 243 455 Z"
          fill="#508AFF"
        />

        <path
          d="M280 20
          C288 73 302 87 356 95
          C302 103 288 117 280 170
          C272 117 258 103 204 95
          C258 87 272 73 280 20Z"
          fill="#FFCA45"
        />
      </svg>

      <svg
        className="wordmark"
        viewBox="0 0 513 100"
        aria-hidden="true"
      >
        <g fill="currentColor" fillRule="evenodd">
          <path
            d="M0 100 V0 H24 L60 45
            L96 0 H120 V100 H96
            V36 L60 79 L24 36 V100Z"
          />

          <path
            d="M250 0 H177
            C152 0 143 13 143 30
            C143 49 155 59 177 59
            H215 Q226 59 226 69
            Q226 79 215 79 H144 V100 H218
            C240 100 251 87 251 69
            C251 50 239 39 217 39
            H178 Q168 39 168 30
            Q168 21 178 21 H250Z"
          />

          <path
            d="M263 100 L310 0 H338
            L385 100 H358 L349 79 H299
            L290 100Z
            M308 58 H340 L324 22Z"
          />

          <path
            d="M403 100 V0 H466
            C494 0 508 14 508 35
            C508 51 499 62 484 67
            L513 100 H482 L456 70
            H428 V100Z
            M428 21 V49 H465
            Q483 49 483 35
            Q483 21 465 21Z"
          />
        </g>
      </svg>
    </a>
  );
}

const navigation = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "الخدمات", href: "#services" },
  { label: "مركز المعرفة", href: "#knowledge" },
  { label: "الأخبار", href: "#news" },
  { label: "الفعاليات", href: "#events" },
  { label: "الإعلام", href: "#media" },
  { label: "تواصل معنا", href: "#contact" }
];

const services = [
  {
    title: "دليل الطالب الجديد",
    description:
      "التعرف على أهم الخطوات التي يحتاجها الطالب قبل السفر وبعد الوصول إلى روسيا.",
    icon: GraduationCap,
    details:
      "ابدأ بمراجعة مستندات القبول وتعليمات الجامعة، واحتفظ بنسخ من وثائقك الأساسية، وتحقق من ترتيبات السكن والوصول قبل السفر."
  },
  {
    title: "الاستقبال والوصول",
    description:
      "معلومات تساعد الطلاب الجدد على التخطيط للوصول إلى مدنهم الجامعية.",
    icon: Plane,
    details:
      "راجع خيارات النقل من المطار إلى الجامعة، وتواصل مع مكتب الطلاب الدوليين لتأكيد تعليمات الوصول ومواعيد استقبال السكن."
  },
  {
    title: "الإرشاد الأكاديمي",
    description:
      "التوجيه الجامعي وتبادل الخبرات بين الطلاب في مختلف التخصصات.",
    icon: BookOpen,
    details:
      "يمكن الاستفادة من تجارب الطلاب في تنظيم الدراسة وفهم النظام الجامعي، مع الرجوع إلى الجامعة في المسائل الأكاديمية الرسمية."
  },
  {
    title: "تعلم اللغة الروسية",
    description:
      "دعم تعلم اللغة الروسية وتشجيع تبادل المعرفة بين الطلاب.",
    icon: Languages,
    details:
      "ابدأ بتعلم الحروف الروسية والمفردات اليومية ومصطلحات تخصصك. ستُنشر مواعيد الدروس عند اعتمادها."
  },
  {
    title: "السكن والإقامة والتأمين",
    description:
      "التعريف بالموارد المرتبطة بالسكن والإقامة والتأمين الصحي.",
    icon: Building2,
    details:
      "تحقق من عقد السكن وشروط التأمين والمواعيد الرسمية لدى الجامعة والجهات المختصة، فالإجراءات قد تتغير."
  },
  {
    title: "دليل المدن والجامعات",
    description:
      "التعرف على المدن الروسية والبيئة الجامعية والحياة الطلابية.",
    icon: MapPin,
    details:
      "سيضم الدليل معلومات المدن والجامعات ووسائل النقل والخدمات المحلية بعد التحقق من مصادرها."
  },
  {
    title: "البنوك والتحويلات المالية",
    description:
      "إرشادات عامة حول الخدمات المالية وفق الضوابط القانونية.",
    icon: Landmark,
    details:
      "تعامل مع الجهات المالية المرخصة وتحقق من الرسوم والشروط. لا تنفذ المنصة تحويلات مالية ولا تحتفظ بأموال المستخدمين."
  },
  {
    title: "دليل مقدمي الخدمات",
    description:
      "التعريف بالخدمات والمساعدين في مختلف المدن الروسية.",
    icon: Users,
    details:
      "ستُنشر بيانات مقدمي الخدمات بعد التحقق منها والحصول على الموافقات اللازمة."
  },
  {
    title: "الأسئلة والاستفسارات",
    description:
      "إجابات تساعد الطلاب على الوصول إلى المعلومات التي يحتاجون إليها.",
    icon: MessageCircle,
    details:
      "يمكن الرجوع إلى مركز المعرفة، وستضاف وسائل التواصل الرسمية عند اعتمادها من الرابطة."
  }
];

const knowledge = [
  {
    title: "الدراسة في روسيا",
    content:
      "راجع الموقع الرسمي للجامعة وبرامجها ومتطلبات القبول واللغة المستخدمة في الدراسة قبل اختيار التخصص."
  },
  {
    title: "التأشيرة والإقامة",
    content:
      "راجع التعليمات المحدثة لدى الجهات القنصلية والجامعة، ولا تعتمد على المعلومات القديمة في إجراءات التأشيرة والإقامة."
  },
  {
    title: "الجامعات والتخصصات",
    content:
      "قارن بين الخطط الدراسية وشروط القبول والاعتراف بالشهادات والرسوم وتكاليف المعيشة."
  },
  {
    title: "تعلم اللغة الروسية",
    content:
      "خصص وقتًا يوميًا للاستماع والمحادثة والقراءة، وابدأ بالمفردات المستخدمة في الحياة الجامعية."
  },
  {
    title: "الحياة اليومية",
    content:
      "خطط لميزانية السكن والمواصلات والطعام والملابس الشتوية، وتعرف على خدمات مدينتك."
  },
  {
    title: "البنوك والخدمات المالية",
    content:
      "راجع الشروط الحالية لدى المؤسسات المرخصة ولا تشارك بيانات بطاقتك أو رموز التحقق مع الآخرين."
  }
];

function Header() {
  const [opened, setOpened] = useState(false);

  return (
    <header className="header">
      <div className="container header-inner">

        <Logo />

        <nav
          className={`navigation ${opened ? "opened" : ""}`}
          id="navigation"
          aria-label="القائمة الرئيسية"
        >
          {navigation.map(item => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpened(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#join" className="join-small">
            انضم إلينا
            <ArrowUpLeft size={16} />
          </a>

          <button
            className="menu-button"
            onClick={() => setOpened(!opened)}
            aria-label={opened ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={opened}
            aria-controls="navigation"
          >
            {opened ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

      </div>
    </header>
  );
}

function HeroArtwork() {
  return (
    <div className="artwork" aria-hidden="true">

      <svg
        viewBox="0 0 650 650"
        className="network-art"
        fill="none"
      >
        <defs>
          <linearGradient
            id="network"
            x1="0"
            y1="0"
            x2="650"
            y2="650"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00D7A1" />
            <stop offset="1" stopColor="#4382FF" />
          </linearGradient>

          <radialGradient id="planet">
            <stop stopColor="#174C78" stopOpacity=".8" />
            <stop offset="1" stopColor="#081B33" stopOpacity=".1" />
          </radialGradient>
        </defs>

        <circle
          cx="325"
          cy="325"
          r="260"
          fill="url(#planet)"
          stroke="#FFFFFF"
          strokeOpacity=".12"
        />

        {[90, 135, 180, 225, 270, 305].map(r => (
          <circle
            key={r}
            cx="325"
            cy="325"
            r={r}
            stroke="#FFFFFF"
            strokeOpacity=".07"
          />
        ))}

        {[70, 135, 205].map(r => (
          <ellipse
            key={r}
            cx="325"
            cy="325"
            rx={r}
            ry="260"
            stroke="#56A6DF"
            strokeOpacity=".16"
          />
        ))}

        {[125, 190, 260, 325, 390, 460, 525].map(y => (
          <path
            key={y}
            d={`M 80 ${y} Q 325 ${y + 70} 570 ${y}`}
            stroke="#FFFFFF"
            strokeOpacity=".055"
          />
        ))}

        <ellipse
          cx="325"
          cy="325"
          rx="312"
          ry="155"
          transform="rotate(-35 325 325)"
          stroke="url(#network)"
          strokeOpacity=".65"
          strokeWidth="1.5"
        />

        <path
          d="M120 470 Q260 60 510 185"
          stroke="url(#network)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="7 9"
        />

        <circle cx="120" cy="470" r="7" fill="#00D7A1" />
        <circle cx="120" cy="470" r="16" stroke="#00D7A1" />
        <circle cx="510" cy="185" r="7" fill="#FFCA45" />
        <circle cx="510" cy="185" r="16" stroke="#FFCA45" />

        <g transform="translate(185 190) scale(.5)">
          <path
            d="M42 466 V151
            Q42 123 70 123 H132
            Q148 123 160 137
            L301 304 L236 382
            L137 263 V466 Z"
            fill="#00C493"
          />
          <path
            d="M200 389
            L405 139 Q418 123 437 123
            H490 Q518 123 518 151
            V466 H423 V267
            L269 455 Q256 470 243 455 Z"
            fill="#508AFF"
          />
          <path
            d="M280 20
            C288 73 302 87 356 95
            C302 103 288 117 280 170
            C272 117 258 103 204 95
            C258 87 272 73 280 20Z"
            fill="#FFCA45"
          />
        </g>
      </svg>

      <div className="location location-moscow">
        <span></span>
        <div>
          <strong>MOSCOW</strong>
          <small>Russia</small>
        </div>
      </div>

      <div className="location location-nouakchott">
        <span></span>
        <div>
          <strong>NOUAKCHOTT</strong>
          <small>Mauritania</small>
        </div>
      </div>

    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow"></div>

      <div className="container hero-inner">

        <div className="hero-content">

          <div className="eyebrow">
            <span></span>
            MAURITANIA × RUSSIA
          </div>

          <h1>
            رابطة الطلاب
            <br />
            الموريتانيين
            <br />
            <em>في روسيا</em>
          </h1>

          <p className="english-name" dir="ltr">
            Mauritanian Students Association in Russia
          </p>

          <p className="hero-description">
            مجتمع طلابي يجمعنا، ومعرفة نتشاركها،
            ودعم يرافقك في رحلتك الجامعية في روسيا.
          </p>

          <div className="hero-actions">

            <a href="#join" className="button primary">
              انضم إلى الرابطة
              <ArrowLeft size={20} />
            </a>

            <a href="#services" className="button outline">
              اكتشف خدماتنا
              <Compass size={20} />
            </a>

          </div>

          <p className="slogan" dir="ltr">
            Your Trusted Student Network in Russia
          </p>

        </div>

        <HeroArtwork />

      </div>

      <div className="hero-bottom container">
        <a href="#about">
          <ChevronDown size={20} />
          اكتشف المزيد
        </a>

        <span dir="ltr">MSAR / STUDENT NETWORK</span>
      </div>

    </section>
  );
}

function SectionHeading({
  label,
  title,
  description
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span>{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section about" id="about">

      <div className="container about-layout">

        <div>
          <SectionHeading
            label="ABOUT MSAR"
            title="أكثر من مجرد رابطة طلابية."
          />

          <p className="large-text">
            رابطة الطلاب الموريتانيين في روسيا مجتمع
            طلابي يهدف إلى جمع الطلاب الموريتانيين،
            وتعزيز التواصل بينهم، وتقديم الدعم الأكاديمي
            والاجتماعي والإداري.
          </p>

          <p className="regular-text">
            نسعى إلى تسهيل اندماج الطلاب في البيئة
            الجامعية الروسية، وتنظيم الأنشطة الثقافية
            والرياضية والاجتماعية، وبناء شبكة من التعاون
            وتبادل الخبرات.
          </p>

          <a className="text-link" href="#services">
            تعرف على خدمات الرابطة
            <ArrowLeft size={20} />
          </a>
        </div>

        <div className="about-feature">

          <div className="feature-icon">
            <Globe2 size={40} />
          </div>

          <span dir="ltr">OUR COMMUNITY</span>

          <h3>
            من موريتانيا
            <br />
            إلى روسيا.
          </h3>

          <p>
            هويتنا تجمعنا، وطموحنا يقودنا،
            والتعاون يصنع تجربتنا الجامعية.
          </p>

          <div className="feature-values">
            <span>التعاون</span>
            <span>المعرفة</span>
            <span>الانتماء</span>
          </div>

        </div>

      </div>

    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="services">

      <div className="container">

        <SectionHeading
          label="STUDENT SERVICES"
          title="كل ما يحتاجه الطالب."
          description="من الاستعداد للسفر وحتى الحياة الجامعية، اكتشف المجالات التي تقدم الرابطة فيها الدعم والإرشاد."
        />

        <div className="services-grid">

          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <details
                className="service-item"
                key={item.title}
              >

                <summary>

                  <div className="service-top">

                    <div className="service-icon">
                      <Icon size={27} />
                    </div>

                    <span className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <span className="service-more">
                    عرض التفاصيل
                    <ChevronDown size={18} />
                  </span>

                </summary>

                <div className="service-details">
                  {item.details}
                </div>

              </details>
            );
          })}

        </div>

      </div>

    </section>
  );
}

function Knowledge() {
  return (
    <section className="knowledge section" id="knowledge">

      <div className="container knowledge-layout">

        <div>

          <SectionHeading
            label="KNOWLEDGE HUB"
            title="المعرفة تبدأ من هنا."
            description="إرشادات أولية تساعدك على التعرف على الدراسة والحياة في روسيا."
          />

          <div className="knowledge-icon">
            <BookOpen size={90} strokeWidth={1.2} />
          </div>

        </div>

        <div className="knowledge-list">

          {knowledge.map((item, index) => (
            <details key={item.title}>

              <summary>

                <span className="knowledge-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong>{item.title}</strong>

                <ChevronDown size={22} />

              </summary>

              <p>{item.content}</p>

            </details>
          ))}

        </div>

      </div>

    </section>
  );
}

function Updates() {
  return (
    <section className="section updates">

      <div className="container updates-grid">

        <div className="update-block" id="news">

          <SectionHeading
            label="MSAR NEWS"
            title="الأخبار والإعلانات"
          />

          <div className="empty-state">
            <Newspaper size={44} strokeWidth={1.4} />
            <h3>لا توجد أخبار منشورة حاليًا</h3>
            <p>
              ستظهر هنا أخبار الرابطة وإعلاناتها الرسمية.
            </p>
          </div>

        </div>

        <div className="update-block" id="events">

          <SectionHeading
            label="UPCOMING EVENTS"
            title="الفعاليات القادمة"
          />

          <div className="empty-state">
            <CalendarDays size={44} strokeWidth={1.4} />
            <h3>لا توجد فعاليات معلنة حاليًا</h3>
            <p>
              تابع هذا القسم للاطلاع على الأنشطة القادمة.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

function Media() {
  return (
    <section className="media section" id="media">

      <div className="container">

        <div className="media-content">

          <div className="media-decoration">
            <Play size={180} strokeWidth={.5} />
          </div>

          <div className="media-inner">

            <span className="media-label">
              MSAR MEDIA
            </span>

            <h2>
              قصصنا،
              <br />
              بأصواتنا.
            </h2>

            <p>
              مساحة مخصصة لتجارب الطلاب والمقابلات
              والبودكاست والتغطيات المصورة والمحتوى
              التعليمي.
            </p>

            <div className="media-types">
              <span>البودكاست</span>
              <span>المقابلات</span>
              <span>الفلوغات</span>
              <span>التغطيات</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

function Join() {
  return (
    <section className="section join-section" id="join">

      <div className="container">

        <div className="join-content">

          <div className="join-icon">
            <Users size={36} />
          </div>

          <span>JOIN OUR COMMUNITY</span>

          <h2>كن جزءًا من مجتمعنا.</h2>

          <p>
            انضم إلى مجتمع الطلاب الموريتانيين في روسيا،
            وشارك في بناء شبكة من التعاون والمعرفة
            والدعم المتبادل.
          </p>

          <div className="pending-notice">
            <ShieldCheck size={22} />
            التسجيل الإلكتروني غير متاح حاليًا
          </div>

        </div>

      </div>

    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="container">

        <div className="footer-grid">

          <div>

            <Logo />

            <p>
              رابطة الطلاب الموريتانيين في روسيا
            </p>

            <p className="footer-en" dir="ltr">
              Mauritanian Students Association in Russia
            </p>

          </div>

          <div>
            <h3>روابط سريعة</h3>

            {navigation.slice(0, 4).map(item => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}

          </div>

          <div>
            <h3>اكتشف المزيد</h3>

            {navigation.slice(4, 7).map(item => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}

            <a href="#join">الانضمام</a>
          </div>

          <div>

            <h3>تواصل معنا</h3>

            <p>
              ستُضاف قنوات التواصل الرسمية
              بعد اعتمادها من الرابطة.
            </p>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} MSAR
            — جميع الحقوق محفوظة
          </span>

          <span dir="ltr">
            Your Trusted Student Network in Russia
          </span>

        </div>

      </div>

    </footer>
  );
}

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Knowledge />
        <Updates />
        <Media />
        <Join />
      </main>

      <Footer />
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("MSAR root element not found");
}

createRoot(root).render(<App />);
