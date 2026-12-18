import Image from "next/image";
import { ArrowUpRightIcon, PlayIcon } from "./icons";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="product" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <a href="#features" className={styles.badge}>
            <span className={styles.badgeLabel}>Новое</span>
            <span>Aurora 2.0 уже здесь — узнать больше</span>
            <ArrowUpRightIcon />
          </a>

          <h1 id="hero-title" className={styles.title}>
            Создавайте{" "}
            <br />
            <em>значимые</em>{" "}
            <br />
            продукты.
          </h1>

          <p className={styles.lead}>
            Aurora — единое цифровое пространство для команд: планируйте,
            создавайте и запускайте продукты в одном месте.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={styles.primary}>
              Начать бесплатно
              <ArrowUpRightIcon />
            </a>
            <a href="#features" className={styles.secondary}>
              <span className={styles.playCircle}>
                <PlayIcon />
              </span>
              Смотреть обзор
            </a>
          </div>
        </div>

        <div className={styles.media}>
          <Image
            src="/images/hero.jpg"
            alt="Уютный интерьер: кресло, столик и ветви растения в тёплом свете"
            fill
            priority
            sizes="(max-width: 960px) 100vw, 48vw"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}
