import { useState } from "react";
import { RefreshCw, Info, X, Coins, TrendingUp } from "lucide-react";
import styles from "./BalanceSummary.module.css";

export default function BalanceSummary({ balance, onRefresh, isRefreshing }) {
  const [showInfo, setShowInfo] = useState(false);

  const estimatedValue = (balance / 240).toFixed(2); // approx ₹1 per 240 VEs

  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.iconCircle}>
          <Coins size={22} />
        </div>
        <div>
          <div className={styles.label}>
            Available VEs
            <button
              className={styles.infoBtn}
              onClick={() => setShowInfo(true)}
              aria-label="What are VEs?"
              title="What are VEs?"
            >
              <Info size={13} />
            </button>
          </div>
          <div className={styles.balance}>
            {balance.toLocaleString("en-IN")}
            <span className={styles.unit}>VEs</span>
          </div>
          <div className={styles.estimate}>
            <TrendingUp size={11} />
            Est. value ≈ ₹{estimatedValue}
          </div>
        </div>
      </div>

      <button
        className={`${styles.refreshBtn} ${isRefreshing ? styles.spinning : ""}`}
        onClick={onRefresh}
        aria-label="Refresh balance"
        title="Refresh balance"
        disabled={isRefreshing}
      >
        <RefreshCw size={16} />
      </button>

      {/* Info Modal */}
      {showInfo && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ve-info-title"
          onClick={() => setShowInfo(false)}
        >
          <div
            className={styles.infoModal}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.infoHeader}>
              <h3 id="ve-info-title">What are VEs?</h3>
              <button
                onClick={() => setShowInfo(false)}
                className={styles.closeBtn}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <p className={styles.infoText}>
              VEs are the primary virtual reward currency of VELOOP Rewards.
              You earn VEs by completing tasks, referrals, and other platform
              activities.
            </p>
            <p className={styles.infoText}>
              The number of VEs required varies depending on the selected
              redemption option and payout method. Check each reward card for
              the exact VE cost before redeeming.
            </p>
            <div className={styles.infoNote}>
              Estimated value shown is approximate and may not reflect exact
              redemption rates for all options.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
