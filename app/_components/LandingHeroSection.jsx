export default function LandingHeroSection() {
  return (
    <section
      className="hero-section min-h-[60vh] py-16 flex items-center justify-center bg-primary-600"
      id="home"
      aria-label="القسم الرئيسي"
    >
      <div className="main-container w-full flex items-center justify-center">
        <article className="mt-10 text-center md:text-right max-w-2xl mx-auto">
          <h1 className="text-secondary-400 text-5xl font-bold mb-8">
            أهلا بكم في سفراء الإعاشة
          </h1>

          <p className="text-white text-lg md:max-w-3/4 mb-8">
            سفراء الإعاشة هي منصة رقمية متخصصة تهدف إلى ربط الكوادر العاملة في
            قطاع الإعاشة خلال مواسم الحج والعمرة في منظومة واحدة متكاملة، لتسهيل
            التواصل الفعّال، وتنظيم العمليات الميدانية، بما يساهم في رفع كفاءة
            تقديم خدمات الإعاشة وتحقيق أعلى معايير الجودة والرضا.
          </p>

          <a
            href="/signup"
            aria-label="سجّل الآن في المنصة"
            className="inline-block px-8 py-3 rounded-lg bg-secondary-500 text-white font-bold shadow hover:bg-secondary-600 transition-colors text-xl mx-auto md:mx-0"
          >
            سجّل الآن
          </a>
        </article>
      </div>
    </section>
  );
}
