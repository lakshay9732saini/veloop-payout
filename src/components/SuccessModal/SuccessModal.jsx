import { CheckCircle2, X, Wallet, RotateCcw, AlertCircle, RefreshCw } from "lucide-react";
import styles from "./SuccessModal.module.css";

// state: "success" | "error" | "processing"
export default function SuccessModal({ isOpen, state, result, onClose, onRetry }) {
  if (!isOpen) return null;

  // Generate a reference ID
  const refId = result?.refId || "VLR-" + Math.random().toString(36).slice(2, 8).toUpperCase();

  if (state === "processing") {
    return (
      <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Processing redemption">
        <div className={styles.modal}>
          <div className={styles.processingCircle}>
            <RefreshCw size={32} className={styles.spinIcon} />
          </div>
          <h2 className={styles.title}>Processing Redemption</h2>
          <p className={styles.subtitle}>
            Please wait while we submit your redemption request…
          </p>
        </div>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Redemption failed">
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
            <X size={16} />
          </button>
          <div className={styles.errorCircle}>
            <AlertCircle size={32} />
          </div>
          <h2 className={styles.title}>Redemption Unsuccessful</h2>
          <p className={styles.subtitle}>
            We couldn't process your redemption right now. Please try again or
            contact support if the issue persists.
          </p>
          <div className={styles.btnRow}>
            <button className={styles.retryBtn} onClick={onRetry}>
              <RotateCcw size={15} /> Try Again
            </button>
            <button className={styles.supportBtn} onClick={onClose}>
              Contact Support
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success
  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Redemption submitted">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
          <X size={16} />
        </button>

        <div className={styles.successRing}>
          <div className={styles.successCircle}>
            <CheckCircle2 size={34} />
          </div>
        </div>

        <h2 className={styles.title}>Redemption Submitted</h2>
        <p className={styles.subtitle}>
          Your redemption request has been submitted successfully. Check your{" "}
          {result?.method?.inputType === "upi" ? "UPI account" : "email"} for updates.
        </p>

        <div className={styles.detailCard}>
          <DetailRow label="Reward" value={result?.option?.label} />
          <DetailRow label="Method" value={result?.method?.label} />
          <DetailRow
            label={result?.method?.inputType === "upi" ? "UPI ID" : "Delivery Email"}
            value={result?.destination}
          />
          <DetailRow label="Reference ID" value={refId} mono />
          <DetailRow label="Status" value="Processing" status />
        </div>

        <button className={styles.walletBtn} onClick={onClose}>
          <Wallet size={16} />
          Back to Rewards
        </button>
      </div>
    </div>
  );
}

function DetailRow({ label, value, mono, status }) {
  return (
    <div className={styles.detailRow}>
      <span className={styles.detailLabel}>{label}</span>
      <span
        className={`${styles.detailValue} ${mono ? styles.mono : ""} ${status ? styles.statusPill : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
