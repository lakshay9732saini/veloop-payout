import { Wallet, ArrowRight, Banknote, Gift, ShoppingBag, Gamepad2, Smartphone, Star } from "lucide-react";
import { FaAmazon } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";
import styles from "./MethodIllustration.module.css";

const configs = {
  upi: {
    accent: "#9d60f8",
    label: "UPI Cash Redemption",
    desc: "Redeem eligible VEs for cash delivered instantly to your UPI ID.",
    Icons: [Wallet, ArrowRight, Banknote],
    tag: "Instant Transfer",
  },
  amazon: {
    accent: "#FF9900",
    label: "Amazon Rewards",
    desc: "Redeem eligible VEs for Amazon Pay Gift Cards delivered to your email.",
    Icons: [Gift, ArrowRight, FaAmazon],
    tag: "Gift Card",
  },
  googlePlay: {
    accent: "#34A853",
    label: "Google Play Rewards",
    desc: "Redeem eligible VEs for Google Play Gift Cards delivered to your email.",
    Icons: [Gamepad2, ArrowRight, SiGooglepay],
    tag: "Digital Card",
  },
};

export default function MethodIllustration({ methodId }) {
  const cfg = configs[methodId] || configs.upi;
  const [IconA, IconB, IconC] = cfg.Icons;

  return (
    <div
      className={styles.card}
      style={{ "--acc": cfg.accent, borderColor: `${cfg.accent}33` }}
    >
      {/* Illustration graphic */}
      <div className={styles.graphic}>
        <div className={styles.iconLeft} style={{ background: `${cfg.accent}18`, color: cfg.accent }}>
          <IconA size={22} />
        </div>
        <div className={styles.arrow} style={{ color: `${cfg.accent}44` }}>
          <IconB size={14} />
        </div>
        <div className={styles.iconCenter} style={{ background: `${cfg.accent}22`, color: cfg.accent }}>
          <Star size={16} fill={cfg.accent} />
        </div>
        <div className={styles.arrow} style={{ color: `${cfg.accent}44` }}>
          <ArrowRight size={14} />
        </div>
        <div className={styles.iconRight} style={{ background: `${cfg.accent}18`, color: cfg.accent }}>
          <IconC size={22} />
        </div>
      </div>

      <div className={styles.textBlock}>
        <div className={styles.label} style={{ color: cfg.accent }}>{cfg.label}</div>
        <p className={styles.desc}>{cfg.desc}</p>
      </div>

      <span
        className={styles.tag}
        style={{ background: `${cfg.accent}15`, color: cfg.accent, borderColor: `${cfg.accent}35` }}
      >
        {cfg.tag}
      </span>
    </div>
  );
}
