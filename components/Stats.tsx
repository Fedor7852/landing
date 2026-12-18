import { StarIcon } from "./icons";
import styles from "./Stats.module.css";

const stats = [
  {
    value: "12K+",
    label: "Активных пользователей",
    note: "Сообщество творческих команд по всему миру",
  },
  {
    value: "98%",
    label: "Довольных клиентов",
    note: "Пользователи, которые любят Aurora каждый день",
  },
  {
    value: "6M+",
    label: "Созданных проектов",
    note: "От идеи до запуска — в одном месте",
  },
  {
    value: "24/7",
    label: "Поддержка",
    note: "Мы рядом, когда вам нужна помощь",
  },
];

export default function Stats() {
  return (
    <section className={styles.stats} aria-label="Aurora в цифрах">
      <div className="container">
        <div className={styles.bar}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.item}>
              <p className={styles.value}>{stat.value}</p>
              <p className={styles.label}>{stat.label}</p>
              <p className={styles.note}>{stat.note}</p>
            </div>
          ))}
          <span className={styles.badge} aria-hidden="true">
            <StarIcon />
          </span>
        </div>
      </div>
    </section>
  );
}
