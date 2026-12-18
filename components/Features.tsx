import { CalendarIcon, RocketIcon, UsersIcon } from "./icons";
import Dashboard from "./Dashboard";
import styles from "./Features.module.css";

const features = [
  {
    icon: CalendarIcon,
    title: "Планируйте",
    text: "Организуйте идеи, задачи и проекты с ясностью и лёгкостью.",
  },
  {
    icon: UsersIcon,
    title: "Создавайте вместе",
    text: "Обсуждайте, проектируйте и итерируйте в реальном времени.",
  },
  {
    icon: RocketIcon,
    title: "Запускайте",
    text: "Доводите продукт до релиза быстрее и следите за результатом.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className={styles.section}
      aria-labelledby="features-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <p className={styles.eyebrow}>Создано для команд</p>
          <h2 id="features-title" className={styles.title}>
            Всё, что нужно,{" "}
            <br />
            в одном <em>красивом</em>{" "}
            <br />
            месте.
          </h2>

          <ul className={styles.list}>
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className={styles.item}>
                <span className={styles.icon}>
                  <Icon />
                </span>
                <span>
                  <h3 className={styles.itemTitle}>{title}</h3>
                  <p className={styles.itemText}>{text}</p>
                </span>
              </li>
            ))}
          </ul>

          <figure id="reviews" className={styles.quote}>
            <blockquote className={styles.quoteText}>
              «Aurora изменила то, как мы работаем. Кажется, продукт создан
              именно для нас.»
            </blockquote>
            <figcaption className={styles.author}>
              <span className={styles.avatar}>СМ</span>
              <span className={styles.authorText}>
                <strong>Софи Мур</strong>
                <span>Product Designer в Flowbase</span>
              </span>
              <span className={styles.stars} aria-label="Оценка 5 из 5">
                ★★★★★
              </span>
            </figcaption>
          </figure>
        </div>

        <Dashboard />
      </div>
    </section>
  );
}
