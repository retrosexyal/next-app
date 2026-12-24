import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import Image from "next/image";
import Link from "next/link";
import styles from "./invitation.module.css";

const storageKey = "limi:toy-workshop:hideInvitation";

export default function ConcertInvitation() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === "true") return;
    } catch {
      // Storage may be disabled in the browser.
    }
    setOpen(true);
  }, []);

  function rememberChoice(checked: boolean) {
    setHidden(checked);
    try {
      if (checked) localStorage.setItem(storageKey, "true");
      else localStorage.removeItem(storageKey);
    } catch {
      // Keep the invitation usable even when persistence is unavailable.
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="invitation-title"
      aria-describedby="invitation-description"
      maxWidth={false}
      classes={{ paper: styles.paper }}
      BackdropProps={{ className: styles.backdrop }}
    >
      <div className={styles.card}>
        <div className={styles.art}>
          <Image src="/concert/0.webp" fill unoptimized loading="eager" alt="" />
        </div>
        <div className={styles.copy}>
          <div className={styles.stars} aria-hidden="true">
            <i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i>
          </div>
          <div className={styles.label}>Открытый урок</div>
          <h2 id="invitation-title">Мастерская <em>игрушек</em></h2>
          <p id="invitation-description">
            Загляните в новогодний буклет и узнайте, как в 13 номерах наших
            юных артистов оживают игрушки!
          </p>
          <Link className={styles.link} href="/concert">
            Открыть буклет
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </Link>
          <label className={styles.choice}>
            <input type="checkbox" checked={hidden} onChange={event => rememberChoice(event.target.checked)} />
            Больше не показывать
          </label>
        </div>
        <button type="button" className={styles.close} aria-label="Закрыть приглашение" onClick={() => setOpen(false)}>
          <svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l10 10M5 15 15 5" />
          </svg>
        </button>
      </div>
    </Dialog>
  );
}
