import { CheckCircle2, Lock, Star, ArrowRight, Clock } from "lucide-react";
import styles from "./RewardOptionCard.module.css";

export default function RewardOptionCard({
  option,
  balance,
  isSelected,
  onSelect,
  accentColor,
}) {
  const isEligible = balance >= option.requiredVEs;
  const shortfall = option.requiredVEs - balance;
  const pct = Math.min(100, Math.round((balance / option.requiredVEs) * 100));

  const statusClass = isEligible ? styles.eligible : styles.locked;

  return (
    <button
      className={`${styles.card} ${isSelected ? styles.selected : ""} ${statusClass}`}
      onClick={() => isEligible && onSelect(option)}
      style={isSelected ? { "--acc": accentColor } : {}}
      disabled={!isEligible}
      aria-pressed={isSelected}
      aria-label={`${option.label}, requires ${option.requiredVEs.toLocaleString()} VEs, ${isEligible ? "eligible" : `need ${shortfall.toLocaleString()} more VEs`}`}
    >
      {option.featured && (
        <span className={styles.featuredBadge}>
          <Star size={9} fill="currentColor" /> Popular
        </span>
      )}

      {/* Amount */}
      <div className={styles.amount}>
        <span className={styles.currency}>{option.currency}</span>
        <span className={styles.value}>{option.amount}</span>
      </div>

      <div className={styles.optionLabel}>{option.description}</div>

      {/* VE cost */}
      <div className={styles.veCost}>
        {option.requiredVEs.toLocaleString("en-IN")} VEs
      </div>

      {/* Progress bar (only for non-eligible) */}
      {!isEligible && (
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${pct}%` }} />
          </div>
          <div className={styles.progressLabel}>{pct}%</div>
        </div>
      )}

      {/* Status pill */}
      <div className={styles.statusRow}>
        {isEligible ? (
          <>
            <span className={`${styles.pill} ${styles.pillGreen}`}>
              <CheckCircle2 size={11} /> Eligible
            </span>
            {isSelected ? (
              <span className={styles.selectedLabel}>Selected</span>
            ) : (
              <span className={styles.redeemCue}>
                Redeem <ArrowRight size={11} />
              </span>
            )}
          </>
        ) : (
          <>
            <span className={`${styles.pill} ${styles.pillRed}`}>
              <Lock size={11} /> Locked
            </span>
            <span className={styles.shortfall}>
              Need {shortfall.toLocaleString("en-IN")} more
            </span>
          </>
        )}
      </div>

      {/* Processing time */}
      <div className={styles.processingTime}>
        <Clock size={10} />
        {option.processingTime}
      </div>

      {isSelected && (
        <span
          className={styles.selectedRing}
          style={{ borderColor: accentColor, boxShadow: `0 0 0 3px ${accentColor}28` }}
        />
      )}
    </button>
  );
}
