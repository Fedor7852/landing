import Logo from "./Logo";
import { ArrowUpRightIcon } from "./icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div>
            <p className={styles.eyebrow}>Готовы начать?</p>
            <h2 className={styles.title}>
              Давайте создадим{" "}
              <br />
              что-то <em>красивое</em>.
            </h2>
          </div>

          <div className={styles.contact}>
            <p className={styles.contactText}>
              Расскажите о задаче — ответим в течение рабочего дня и предложим
              следующий шаг.
            </p>
            <a href="mailto:hello@aurora.studio" className={styles.email}>
              hello@aurora.studio
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.brandCol}>
            <Logo className={styles.logo} />
            <p className={styles.brandText}>
              Цифровое пространство для команд, которые создают значимые
              продукты.
            </p>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <h3>Продукт</h3>
              <ul>
                <li>
                  <a href="#product">Обзор</a>
                </li>
                <li>
                  <a href="#features">Возможности</a>
                </li>
                <li>
                  <a href="#reviews">Отзывы</a>
                </li>
                <li>
                  <a href="#contact">Связаться</a>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h3>Компания</h3>
              <ul>
                <li>
                  <a href="#product">О нас</a>
                </li>
                <li>
                  <a href="#features">Блог</a>
                </li>
                <li>
                  <a href="#contact">Контакты</a>
                </li>
              </ul>
            </div>

            <div className={styles.col}>
              <h3>Соцсети</h3>
              <ul>
                <li>
                  <a
                    href="https://www.behance.net"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Behance
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Pinterest
                  </a>
                </li>
                <li>
                  <a href="https://t.me" target="_blank" rel="noreferrer">
                    Telegram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.legal}>
          <span>© 2026 Aurora. Все права защищены.</span>
          <span>Сделано с любовью к деталям.</span>
        </div>
      </div>
    </footer>
  );
}
