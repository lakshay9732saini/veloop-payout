import { useState, useEffect, useRef } from "react";
import { X, ChevronRight, Shield, AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import styles from "./RedemptionModal.module.css";

// ─── UPI Validation ──────────────────────────────────────────────────────────
function validateUPI(val) {
  if (!val.trim()) return { valid: false, msg: "UPI ID is required." };
  const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  if (!pattern.test(val.trim()))
    return { valid: false, msg: "Please enter a valid UPI ID (e.g. name@upi, name@okaxis)." };
  return { valid: true, msg: "✓ UPI ID looks valid." };
}

// ─── Email Validation ─────────────────────────────────────────────────────────
function validateEmail(val) {
  if (!val.trim()) return { valid: false, msg: "Email address is required." };
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(val.trim()))
    return { valid: false, msg: "Please enter a valid email address." };
  return { valid: true, msg: "✓ Email looks good." };
}

// ─── Steps ────────────────────────────────────────────────────────────────────
// step 1 = enter details, step 2 = review + confirm

export default function RedemptionModal({
  isOpen,
  onClose,
  method,
  option,
  balance,
  onConfirm,
}) {
  const [step, setStep] = useState(1);
  const [inputVal, setInputVal] = useState("");
  const [touched, setTouched] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef(null);

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setInputVal("");
      setTouched(false);
      setIsProcessing(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Trap scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen || !option || !method) return null;

  const isUPI = method.inputType === "upi";
  const validate = isUPI ? validateUPI : validateEmail;
  const validation = validate(inputVal);
  const remaining = balance - option.requiredVEs;

  function handleContinue() {
    setTouched(true);
    if (!validation.valid) return;
    setStep(2);
  }

  function handleConfirm() {
    setIsProcessing(true);
    // Simulate async processing
    setTimeout(() => {
      setIsProcessing(false);
      onConfirm({ option, method, destination: inputVal });
    }, 1800);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") onClose();
  }

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Redeem reward"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div
              className={styles.methodDot}
              style={{ background: method.accentColor }}
            />
            <span className={styles.headerTitle}>
              {step === 1 ? "Review Your Redemption" : "Confirm Redemption"}
            </span>
          </div>
          <button
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Step indicator */}
        <div className={styles.stepRow}>
          <div className={`${styles.stepItem} ${step >= 1 ? styles.stepActive : ""}`}>
            <span className={styles.stepNum}>1</span>
            <span>Details</span>
          </div>
          <div className={styles.stepLine} />
          <div className={`${styles.stepItem} ${step >= 2 ? styles.stepActive : ""}`}>
            <span className={styles.stepNum}>2</span>
            <span>Confirm</span>
          </div>
        </div>

        {/* ── Step 1: Enter Details ───────────────────────────── */}
        {step === 1 && (
          <div className={styles.body}>
            {/* Summary rows */}
            <div className={styles.summaryCard}>
              <SummaryRow label="Method" value={method.label} />
              <SummaryRow label="Reward" value={option.label} accent />
              <SummaryRow
                label="Required VEs"
                value={`${option.requiredVEs.toLocaleString("en-IN")} VEs`}
                highlight
              />
              <SummaryRow
                label="Available VEs"
                value={`${balance.toLocaleString("en-IN")} VEs`}
              />
              <SummaryRow
                label="Remaining VEs"
                value={`${remaining.toLocaleString("en-IN")} VEs`}
                last
        dim={remaining < 0}
              />
            </div>

            {/* Input */}
            <div className={styles.formGroup}>
              <label htmlFor="payout-input" className={styles.formLabel}>
                {method.inputLabel}
              </label>
              <input
                id="payout-input"
                ref={inputRef}
                type={isUPI ? "text" : "email"}
                className={`${styles.formInput} ${
                  touched
                    ? validation.valid
                      ? styles.inputValid
                      : styles.inputError
                    : ""
                }`}
                placeholder={method.inputPlaceholder}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onBlur={() => setTouched(true)}
                autoComplete={isUPI ? "off" : "email"}
                aria-describedby="payout-input-hint payout-input-msg"
              />
              <p id="payout-input-hint" className={styles.formHint}>
                {method.inputHint}
              </p>
              {touched && (
                <p
                  id="payout-input-msg"
                  className={`${styles.formMsg} ${
                    validation.valid ? styles.msgValid : styles.msgError
                  }`}
                  role="alert"
                >
                  {validation.msg}
                </p>
              )}
            </div>

            <button
              className={styles.primaryBtn}
              style={{ background: method.accentColor }}
              onClick={handleContinue}
            >
              Review & Continue <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* ── Step 2: Confirm ─────────────────────────────────── */}
        {step === 2 && (
          <div className={styles.body}>
            <div className={styles.summaryCard}>
              <SummaryRow label="Reward" value={option.label} accent />
              <SummaryRow
                label="VE Cost"
                value={`${option.requiredVEs.toLocaleString("en-IN")} VEs`}
                highlight
              />
              <SummaryRow
                label={isUPI ? "UPI ID" : "Delivery Email"}
                value={inputVal}
              />
              <SummaryRow
                label="After Redemption"
                value={`${remaining.toLocaleString("en-IN")} VEs remaining`}
                last
              />
            </div>

            {/* Warning */}
            <div className={styles.warningBox}>
              <AlertTriangle size={14} className={styles.warnIcon} />
              <p>
                Please make sure your payout details are correct. Rewards may be
                delivered to the information provided during redemption.
              </p>
            </div>

            {/* Trust row */}
            <div className={styles.trustRow}>
              <Shield size={13} />
              <span>Your details are only used to process this redemption.</span>
            </div>

            <div className={styles.btnRow}>
              <button
                className={styles.secondaryBtn}
                onClick={() => setStep(1)}
                disabled={isProcessing}
              >
                ← Edit Details
              </button>
              <button
                className={`${styles.primaryBtn} ${styles.confirmBtn}`}
                style={{ background: method.accentColor }}
                onClick={handleConfirm}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <Loader2 size={16} className={styles.spinIcon} />
                    Processing…
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={16} />
                    Confirm &amp; Redeem
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SummaryRow({ label, value, accent, highlight, last, dim }) {
  return (
    <div className={`${styles.summaryRow} ${last ? styles.summaryLast : ""}`}>
      <span className={styles.rowLabel}>{label}</span>
      <span
        className={`${styles.rowValue} ${accent ? styles.rowAccent : ""} ${
          highlight ? styles.rowHighlight : ""
        } ${dim ? styles.rowDim : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
