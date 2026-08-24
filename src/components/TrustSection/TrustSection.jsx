import { Shield, Lock, CheckCircle2, Eye, ListChecks, ChevronDown } from "lucide-react";
import { useState } from "react";
import { REDEEM_CHECKLIST } from "../../data/payoutOptions";
import styles from "./TrustSection.module.css";

const ICONS = {
  shield: Shield,
  lock: Lock,
  "check-circle": CheckCircle2,
  eye: Eye,
};

const TRUST_POINTS = [
  { icon: "shield", text: "Transparent VE requirements" },
  { icon: "lock", text: "Secure payout details" },
  { icon: "check-circle", text: "Clear redemption status" },
  { icon: "eye", text: "Confirmation before submission" },
];

export default function TrustSection() {
  const [showChecklist, setShowChecklist] = useState(false);

  return (
    <div className={styles.wrapper}>
      {/* Trust points */}
      <div className={styles.trustCard}>
        <div className={styles.trustTitle}>
          <Shield size={14} />
          Your Redemption, Clearly Explained
        </div>
        <div className={styles.trustGrid}>
          {TRUST_POINTS.map((pt, i) => {
            const Icon = ICONS[pt.icon] || Shield;
            return (
              <div className={styles.trustItem} key={i}>
                <Icon size={13} />
                <span>{pt.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Before You Redeem accordion */}
      <button
        className={styles.accordionTrigger}
        onClick={() => setShowChecklist((p) => !p)}
        aria-expanded={showChecklist}
      >
        <ListChecks size={14} />
        <span>Before You Redeem</span>
        <ChevronDown
          size={14}
          className={`${styles.chevron} ${showChecklist ? styles.chevronOpen : ""}`}
        />
      </button>
      {showChecklist && (
        <div className={styles.checklistBody}>
          <ol className={styles.checklist}>
            {REDEEM_CHECKLIST.map((item, i) => (
              <li key={i} className={styles.checklistItem}>
                <span className={styles.checkNum}>{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
