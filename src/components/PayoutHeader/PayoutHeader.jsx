import { Coins, ArrowRight } from "lucide-react";
import styles from "./PayoutHeader.module.css";

export default function PayoutHeader({ method }) {
  return (
    <div className={styles.header}>
      <div className={styles.breadcrumb}>
        <span>VELOOP Rewards</span>
        <ArrowRight size={12} />
        <span className={styles.active}>Payout</span>
      </div>
      <div className={styles.titleRow}>
        <div className={styles.iconWrap}>
          <Coins size={28} />
        </div>
        <div>
          <h1 className={styles.title}>Redeem Your Rewards</h1>
          <p className={styles.subtitle}>
            Turn your earned VEs into eligible rewards through your preferred
            payout method.
          </p>
        </div>
      </div>
    </div>
  );
}
