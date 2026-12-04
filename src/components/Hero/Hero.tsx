import Image from "next/image";

import css from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={css.hero}>
      <div className="container">
        <div className={css.content}>
          <h1 className={css.title}>Your medication delivered</h1>

          <p className={css.description}>
            Say goodbye to all your healthcare worries with us
          </p>
        </div>

        <picture className={css.imageWrapper}>
          <source
            media="(min-width: 1440px)"
            srcSet="/images/hero-desktop.png"
          />
          <source media="(min-width: 768px)" srcSet="/images/hero-tablet.png" />

          <Image
            src="/images/hero-mobile.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className={css.image}
          />
        </picture>
      </div>
    </section>
  );
};

export default Hero;
