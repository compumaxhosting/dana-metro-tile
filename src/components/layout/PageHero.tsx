type PageHeroProps = {
  backgroundImage: string;
  subtitle: React.ReactNode;
  title: React.ReactNode;
  description: string;
  animateEntrance?: boolean;
};

const PageHero = ({
  backgroundImage,
  subtitle,
  title,
  description,
  animateEntrance = false,
}: PageHeroProps) => {
  return (
    <section
      className="relative h-[380px] sm:h-[420px] lg:h-[450px] bg-cover bg-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1280px] items-center px-6 lg:px-12">
        <div className="w-full max-w-[1100px]">

          <p className={`mb-8 text-xs uppercase tracking-[0.45em] text-premium-beige font-sans ${animateEntrance ? "about-hero-subtitle" : ""}`}>
            {subtitle}
          </p>

          <h1 className={`mb-4 font-cormorant text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] text-white ${animateEntrance ? "about-hero-title" : ""}`}>
            {title}
          </h1>

          <p className={`max-w-[900px] text-[20px] leading-9 text-gray-200 ${animateEntrance ? "about-hero-description" : ""}`}>
            {description}
          </p>

        </div>
      </div>
    </section>
  );
};

export default PageHero;