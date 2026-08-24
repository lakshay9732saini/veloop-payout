import { Wallet } from "lucide-react";
import { FaAmazon } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";
import styles from "./PayoutMethodSelector.module.css";

const METHOD_META = {
  upi: {
    Icon: () => <Wallet size={22} />,
    name: "UPI",
    desc: "Cash via UPI transfer",
    badge: "Instant Cash",
    accent: "#9d60f8",
  },
  amazon: {
    Icon: () => <FaAmazon size={20} />,
    name: "Amazon",
    desc: "Amazon Gift Card",
    badge: "Gift Card",
    accent: "#FF9900",
  },
  googlePlay: {
    Icon: () => <SiGooglepay size={24} />,
    name: "Google Play",
    desc: "Play Gift Card",
    badge: "Gift Card",
    accent: "#34A853",
  },
};

export default function PayoutMethodSelector({ selected, onChange }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>Choose Payout Method</div>
      <div className={styles.tabs} role="tablist" aria-label="Payout method">
        {Object.entries(METHOD_META).map(([key, meta]) => {
          const isSelected = selected === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={isSelected}
              className={`${styles.tab} ${isSelected ? styles.tabActive : ""}`}
              style={isSelected ? { "--accent": meta.accent } : {}}
              onClick={() => onChange(key)}
            >
              <span
                className={styles.iconWrap}
                style={{ color: isSelected ? meta.accent : undefined }}
              >
                <meta.Icon />
              </span>
              <span className={styles.tabName}>{meta.name}</span>
              <span className={styles.tabDesc}>{meta.desc}</span>

              {isSelected && (
                <span
                  className={styles.badge}
                  style={{
                    background: `${meta.accent}18`,
                    color: meta.accent,
                    borderColor: `${meta.accent}40`,
                  }}
                >
                  {meta.badge}
                </span>
              )}
              {isSelected && (
                <span
                  className={styles.activeBar}
                  style={{ background: meta.accent }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
