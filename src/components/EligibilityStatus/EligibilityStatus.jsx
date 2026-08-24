import { CheckCircle2, AlertCircle, TrendingUp, Info } from "lucide-react";
import styles from "./EligibilityStatus.module.css";

export default function EligibilityStatus({ balance, lowestRequired, selectedOption }) {
  if (selectedOption) {
    const isEligible = balance >= selectedOption.requiredVEs;
    const shortfall = selectedOption.requiredVEs - balance;

    return (
      <div className={`${styles.banner} ${isEligible ? styles.green : styles.red}`}>
        <div className={styles.icon}>
          {isEligible ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
        </div>
        <div className={styles.text}>
          {isEligible ? (
            <>
              <strong>You can redeem this reward.</strong> Your balance covers the{" "}
              {selectedOption.requiredVEs.toLocaleString("en-IN")} VE requirement.
            </>
          ) : (
            <>
              <strong>Not enough VEs.</strong> You need{" "}
              {shortfall.toLocaleString("en-IN")} more VEs to unlock this reward.
            </>
          )}
        </div>
        <div className={styles.infoTip} title="Eligibility is based on your current available VE balance.">
          <Info size={13} />
        </div>
      </div>
    );
  }

  if (balance < lowestRequired) {
    return (
      <div className={`${styles.banner} ${styles.amber}`}>
        <div className={styles.icon}>
          <TrendingUp size={18} />
        </div>
        <div className={styles.text}>
          <strong>Keep earning!</strong> You need at least{" "}
          {lowestRequired.toLocaleString("en-IN")} VEs to unlock the first reward.
          You currently have {balance.toLocaleString("en-IN")} VEs.
        </div>
      </div>
    );
  }

  return null;
}
