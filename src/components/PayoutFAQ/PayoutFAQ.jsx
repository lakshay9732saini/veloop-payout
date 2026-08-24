import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_DATA } from "../../data/payoutOptions";
import styles from "./PayoutFAQ.module.css";

export default function PayoutFAQ() {
  const [openId, setOpenId] = useState(null);

  function toggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <HelpCircle size={16} />
        <h2 className={styles.title}>Frequently Asked Questions</h2>
      </div>
      <div className={styles.list}>
        {FAQ_DATA.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
            >
              <button
                className={styles.question}
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-body-${faq.id}`}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={15}
                  className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ""}`}
                />
              </button>
              {isOpen && (
                <div
                  id={`faq-body-${faq.id}`}
                  className={styles.answer}
                  role="region"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
