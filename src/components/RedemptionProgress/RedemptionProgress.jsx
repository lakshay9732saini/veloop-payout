import { useEffect, useState } from "react";
import { Target } from "lucide-react";
import styles from "./RedemptionProgress.module.css";

export default function RedemptionProgress({ balance, options }) {
  const [animPct, setAnimPct] = useState(0);

  // Find the next reward the user hasn't unlocked yet
  const sorted = [...options].sort((a, b) => a.requiredVEs - b.requiredVEs);
  const nextOption = sorted.find((o) => balance < o.requiredVEs);

  useEffect(() => {
    if (!nextOption) return;
    const target = Math.min(100, Math.round((balance / nextOption.requiredVEs) * 100));
    const timer = setTimeout(() => setAnimPct(target), 120);
    return () => clearTimeout(timer);
  }, [balance, nextOption]);

  if (!nextOption) {
    return (
      <div className={styles.card}>
        <div className={styles.allUnlocked}>
          <Target size={18} />
          <span>All rewards unlocked for your current balance!</span>
        </div>
      </div>
    );
  }

  const remaining = nextOption.requiredVEs - balance;
  const pct = Math.min(100, Math.round((balance / nextOption.requiredVEs) * 100));

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <Target size={15} />
          <span>Progress to Next Reward</span>
        </div>
        <span className={styles.nextLabel}>{nextOption.label}</span>
      </div>

      <div className={styles.counts}>
        <span className={styles.current}>
          {balance.toLocaleString("en-IN")}
        </span>
        <span className={styles.slash}>/</span>
        <span className={styles.total}>
          {nextOption.requiredVEs.toLocaleString("en-IN")} VEs
        </span>
      </div>

      <div className={styles.barWrap} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% progress to next reward`}>
        <div
          className={styles.barFill}
          style={{ width: `${animPct}%` }}
        />
        <span className={styles.barLabel}>{pct}%</span>
      </div>

      <div className={styles.remaining}>
        <span className={styles.remainingNum}>
          {remaining.toLocaleString("en-IN")} VEs remaining
        </span>
        <span className={styles.tip}>Keep earning to unlock this reward</span>
      </div>
    </div>
  );
}
