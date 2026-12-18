import {
  ArrowRightIcon,
  CalendarIcon,
  ChartIcon,
  CheckSquareIcon,
  ChevronDownIcon,
  FolderIcon,
  HomeIcon,
  MessageIcon,
  SettingsIcon,
  StarIcon,
  UsersIcon,
} from "./icons";
import styles from "./Dashboard.module.css";

const menu = [
  { icon: HomeIcon, label: "Панель", active: true },
  { icon: FolderIcon, label: "Проекты", active: false },
  { icon: CheckSquareIcon, label: "Задачи", active: false },
  { icon: CalendarIcon, label: "Календарь", active: false },
  { icon: MessageIcon, label: "Сообщения", active: false },
  { icon: UsersIcon, label: "Команда", active: false },
  { icon: ChartIcon, label: "Аналитика", active: false },
  { icon: SettingsIcon, label: "Настройки", active: false },
];

const projects = [
  { name: "Aurora Website Redesign", type: "Веб-дизайн", progress: 75, tone: "dark" },
  { name: "Mobile App Concept", type: "UI/UX дизайн", progress: 60, tone: "clay" },
  { name: "Brand Identity Design", type: "Брендинг", progress: 90, tone: "olive" },
  { name: "Marketing Landing Page", type: "Веб-дизайн", progress: 40, tone: "sand" },
];

export default function Dashboard() {
  return (
    <div
      className={styles.window}
      role="img"
      aria-label="Пример интерфейса Aurora: панель управления с проектами, задачами и прогрессом"
    >
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <StarIcon />
          <span>AURORA</span>
        </div>

        <nav className={styles.menu} aria-label="Меню панели">
          {menu.map(({ icon: Icon, label, active }) => (
            <span
              key={label}
              className={active ? `${styles.menuItem} ${styles.active}` : styles.menuItem}
            >
              <Icon />
              {label}
            </span>
          ))}
        </nav>

        <div className={styles.user}>
          <span className={styles.userAvatar}>ОР</span>
          <span className={styles.userName}>
            Оливия Райс
            <small>Pro-план</small>
          </span>
          <ChevronDownIcon />
        </div>
      </aside>

      <div className={styles.main}>
        <div className={styles.topbar}>Панель</div>

        <p className={styles.hello}>
          Доброе утро, Оливия <span aria-hidden="true">👋</span>
        </p>
        <p className={styles.sub}>
          Вот что происходит в ваших проектах сегодня.
        </p>

        <div className={styles.kpis}>
          <div className={styles.kpi}>
            <span className={styles.kpiLabel}>Проекты</span>
            <strong className={styles.kpiValue}>24</strong>
            <span className={styles.kpiDelta}>↑ 12% за неделю</span>
          </div>
          <div className={styles.kpi}>
            <span className={styles.kpiLabel}>Задачи</span>
            <strong className={styles.kpiValue}>128</strong>
            <span className={styles.kpiDelta}>↑ 8% за неделю</span>
          </div>
          <div className={styles.kpi}>
            <span className={styles.kpiLabel}>Прогресс</span>
            <strong className={styles.kpiValue}>75%</strong>
            <span className={styles.kpiDelta}>↑ 15% за неделю</span>
            <div className={styles.kpiBar}>
              <span style={{ width: "75%" }} />
            </div>
          </div>
        </div>

        <div className={styles.recentHead}>
          <h3>Недавние проекты</h3>
          <span aria-hidden="true">···</span>
        </div>

        <ul className={styles.projects}>
          {projects.map((project) => (
            <li key={project.name} className={styles.project}>
              <span
                className={`${styles.thumb} ${styles[project.tone]}`}
                aria-hidden="true"
              />
              <span className={styles.projectInfo}>
                <strong>{project.name}</strong>
                <small>{project.type}</small>
              </span>
              <span className={styles.track} aria-hidden="true">
                <span style={{ width: `${project.progress}%` }} />
              </span>
              <span className={styles.percent}>{project.progress}%</span>
            </li>
          ))}
        </ul>

        <span className={styles.viewAll}>
          Все проекты
          <ArrowRightIcon />
        </span>
      </div>
    </div>
  );
}
