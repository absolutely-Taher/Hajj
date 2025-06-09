export default function LandingHeroSection() {
  return (
    <section className="hero-section h-screen [60vh]" id="home">
      <div className="main-container h-full flex items-center justify-center">
        <article className="mt-25 text-center md:text-right">
          <h1 className="text-secondary-400 text-5xl font-bold mb-10">
            أهلا بكم في سفراء الإعاشة
          </h1>

          <p className="text-white text-lg md:max-w-3/4">
            سفراء الإعاشة هي منصة رقمية متخصصة تهدف إلى ربط الكوادر العاملة في
            قطاع الإعاشة خلال مواسم الحج والعمرة في منظومة واحدة متكاملة، لتسهيل
            التواصل الفعّال، وتنظيم العمليات الميدانية، بما يساهم في رفع كفاءة
            تقديم خدمات الإعاشة وتحقيق أعلى معايير الجودة والرضا.
          </p>
        </article>
      </div>
    </section>
  );
}
