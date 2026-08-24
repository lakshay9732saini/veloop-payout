import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Wallet, Gift, Gamepad2, BarChart2,
  ArrowLeftRight, Award, Users, Settings, HelpCircle,
  Bell, RefreshCw, Star, ChevronRight, TrendingUp,
  Coins, Menu, X as XIcon
} from "lucide-react";
import { FaAmazon } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";

import { PAYOUT_METHODS } from "../../data/payoutOptions";
import BalanceSummary   from "../../components/BalanceSummary/BalanceSummary";
import PayoutMethodSelector from "../../components/PayoutMethodSelector/PayoutMethodSelector";
import MethodIllustration   from "../../components/MethodIllustration/MethodIllustration";
import RewardOptionCard     from "../../components/RewardOptionCard/RewardOptionCard";
import EligibilityStatus    from "../../components/EligibilityStatus/EligibilityStatus";
import RedemptionProgress   from "../../components/RedemptionProgress/RedemptionProgress";
import RedemptionModal      from "../../components/RedemptionModal/RedemptionModal";
import SuccessModal         from "../../components/SuccessModal/SuccessModal";
import TrustSection         from "../../components/TrustSection/TrustSection";
import PayoutFAQ            from "../../components/PayoutFAQ/PayoutFAQ";

import styles from "./Payout.module.css";

const MOCK_BALANCE = 3850;
const VALID_METHODS = ["upi", "amazon", "googlePlay"];

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Dashboard",    href: "/" },
  { icon: TrendingUp,      label: "Level Progress", href: "#" },
  { icon: Gift,            label: "Rewards",       href: "#" },
  { icon: Gamepad2,        label: "Play & Earn",   href: "#" },
  { icon: BarChart2,       label: "Earnings",      href: "#" },
  { icon: ArrowLeftRight,  label: "Transactions",  href: "#" },
  { icon: Award,           label: "Achievements",  href: "#" },
  { icon: Users,           label: "Referrals",     href: "#" },
  { icon: Settings,        label: "Settings",      href: "#" },
  { icon: HelpCircle,      label: "Help & Support",href: "#" },
];

export default function Payout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const methodParam  = searchParams.get("method");
  const activeMethodId = VALID_METHODS.includes(methodParam) ? methodParam : "upi";
  const activeMethod   = PAYOUT_METHODS[activeMethodId];

  const [balance,       setBalance]       = useState(MOCK_BALANCE);
  const [isRefreshing,  setIsRefreshing]  = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [modalOpen,     setModalOpen]     = useState(false);
  const [resultState,   setResultState]   = useState(null);
  const [resultData,    setResultData]    = useState(null);
  const [sidebarOpen,   setSidebarOpen]   = useState(false);

  useEffect(() => { setSelectedOption(null); }, [activeMethodId]);

  // close sidebar on resize
  useEffect(() => {
    const fn = () => { if (window.innerWidth > 900) setSidebarOpen(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 900);
  }, []);

  function handleConfirmRedemption({ option, method, destination }) {
    setModalOpen(false);
    setResultData({ option, method, destination, refId: genRef() });
    setResultState("success");
    setBalance(b => b - option.requiredVEs);
    setSelectedOption(null);
  }

  const lowestRequired = Math.min(...activeMethod.options.map(o => o.requiredVEs));
  const hasAnyEligible = activeMethod.options.some(o => balance >= o.requiredVEs);

  return (
    <div className={styles.shell}>

      {/* ── Sidebar ─────────────────────────────────────── */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ""}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Coins size={20} />
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoVeloop}>Veloop</span>
            <span className={styles.logoRewards}>Rewards</span>
          </div>
        </div>

        {/* User */}
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>
            <span>U</span>
          </div>
          <div>
            <div className={styles.userGreet}>Hello,</div>
            <div className={styles.userName}>VeLoop Admin</div>
            <div className={styles.userLevel}>Level 04</div>
          </div>
        </div>

        {/* Nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map(({ icon: Icon, label, href }) => {
            const isActive = label === "Rewards";
            return (
              <a
                key={label}
                href={href}
                className={`${styles.navItem} ${isActive ? styles.navActive : ""}`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>

        {/* Referral card */}
        <div className={styles.referralCard}>
          <div className={styles.referralIcon}><Star size={16} fill="currentColor" /></div>
          <div className={styles.referralTitle}>Invite Friends<br />Earn More!</div>
          <div className={styles.referralDesc}>Get 100 VEs for every successful referral.</div>
          <button className={styles.referralBtn}>Invite Now</button>
        </div>
      </aside>

      {/* Sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div className={styles.sidebarOverlay} onClick={() => setSidebarOpen(false)} />
      )}

      {/* ── Main ────────────────────────────────────────── */}
      <div className={styles.main}>

        {/* Top bar */}
        <header className={styles.topbar}>
          <button
            className={styles.menuBtn}
            onClick={() => setSidebarOpen(s => !s)}
            aria-label="Toggle menu"
          >
            {sidebarOpen ? <XIcon size={20} /> : <Menu size={20} />}
          </button>

          <div className={styles.topbarLeft}>
            <h1 className={styles.pageTitle}>Payout</h1>
            <p className={styles.pageSub}>Turn your earned VEs into real rewards</p>
          </div>

          <div className={styles.topbarRight}>
            <div className={styles.topStat}>
              <div className={styles.topStatIcon} style={{background:"linear-gradient(135deg,#7c3aed,#9d60f8)"}}>
                <Coins size={13} />
              </div>
              <span className={styles.topStatVal}>{balance.toLocaleString("en-IN")} VEs</span>
            </div>
            <div className={styles.topStat}>
              <div className={styles.topStatIcon} style={{background:"linear-gradient(135deg,#0ea5e9,#38bdf8)"}}>
                <Star size={13} fill="currentColor"/>
              </div>
              <span className={styles.topStatVal}>120 Gems</span>
            </div>
            <button className={styles.bellBtn} aria-label="Notifications">
              <Bell size={18} />
              <span className={styles.bellDot} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className={styles.content}>

          {/* Hero banner */}
          <div className={styles.heroBanner}>
            <div className={styles.heroLeft}>
              <p className={styles.heroKicker}>Redeem Your Rewards</p>
              <h2 className={styles.heroHeading}>
                Turn VEs into <span className={styles.heroAccent}>Real Value.</span>
              </h2>
              <p className={styles.heroDesc}>
                Choose your preferred payout method and redeem your earned VEs instantly.
              </p>
              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>{balance.toLocaleString("en-IN")}</span>
                  <span className={styles.heroStatLabel}>Available VEs</span>
                </div>
                <div className={styles.heroStatDivider} />
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>3</span>
                  <span className={styles.heroStatLabel}>Methods</span>
                </div>
                <div className={styles.heroStatDivider} />
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>
                    {activeMethod.options.filter(o => balance >= o.requiredVEs).length}
                  </span>
                  <span className={styles.heroStatLabel}>Eligible</span>
                </div>
              </div>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroGraphic}>
                <div className={styles.heroOrb1} />
                <div className={styles.heroOrb2} />
                <div className={styles.heroCoins}>
                  <div className={styles.heroCoin} style={{background:"linear-gradient(135deg,#7c3aed,#4f46e5)"}}>
                    <Coins size={22} />
                  </div>
                  <div className={styles.heroCoin} style={{background:"linear-gradient(135deg,#FF9900,#FF6B00)"}}>
                    <FaAmazon size={20} />
                  </div>
                  <div className={styles.heroCoin} style={{background:"linear-gradient(135deg,#34A853,#0F9D58)"}}>
                    <SiGooglepay size={22} />
                  </div>
                </div>
                <Star size={18} className={styles.heroStar1} />
                <Star size={12} className={styles.heroStar2} />
                <Star size={10} className={styles.heroStar3} />
              </div>
            </div>
          </div>

          {/* Balance bar */}
          <div className={styles.balanceRow}>
            <BalanceSummary
              balance={balance}
              onRefresh={handleRefresh}
              isRefreshing={isRefreshing}
            />
          </div>

          {/* Method selector */}
          <PayoutMethodSelector
            selected={activeMethodId}
            onChange={(m) => setSearchParams({ method: m })}
          />

          {/* Content grid */}
          <div className={styles.grid}>

            {/* Left: reward cards */}
            <div className={styles.leftCol}>
              <MethodIllustration methodId={activeMethodId} />

              {!hasAnyEligible && (
                <div className={styles.noBalBanner}>
                  <TrendingUp size={18} />
                  <div>
                    <strong>Keep earning!</strong> You need at least{" "}
                    {lowestRequired.toLocaleString("en-IN")} VEs to unlock the first reward.
                    <button className={styles.earnLink} onClick={() => navigate("/")}>
                      Start Earning →
                    </button>
                  </div>
                </div>
              )}

              <EligibilityStatus
                balance={balance}
                lowestRequired={lowestRequired}
                selectedOption={selectedOption}
              />

              <div className={styles.sectionLabel}>
                <Gift size={14} />
                Select a Reward
              </div>

              <div className={styles.cardsGrid}>
                {activeMethod.options.map(option => (
                  <RewardOptionCard
                    key={option.id}
                    option={option}
                    balance={balance}
                    isSelected={selectedOption?.id === option.id}
                    onSelect={setSelectedOption}
                    accentColor={activeMethod.accentColor}
                  />
                ))}
              </div>

              {/* Redeem CTA */}
              <button
                className={`${styles.redeemBtn} ${selectedOption ? styles.redeemActive : ""}`}
                style={selectedOption ? { "--acc": activeMethod.accentColor } : {}}
                onClick={() => selectedOption && setModalOpen(true)}
                disabled={!selectedOption}
                aria-label={selectedOption ? `Redeem ${selectedOption.label}` : "Select a reward to continue"}
              >
                {selectedOption ? (
                  <>
                    <span>Redeem Now — {selectedOption.label}</span>
                    <span className={styles.redeemArrow}><ChevronRight size={18} /></span>
                  </>
                ) : (
                  "Select a Reward to Continue"
                )}
              </button>
            </div>

            {/* Right: sidebar info */}
            <div className={styles.rightCol}>
              <RedemptionProgress balance={balance} options={activeMethod.options} />

              {/* Reward comparison */}
              <div className={styles.compCard}>
                <div className={styles.compHeader}>
                  <BarChart2 size={14} />
                  Reward Overview
                </div>
                <table className={styles.compTable} aria-label="Reward comparison">
                  <thead>
                    <tr>
                      <th>Reward</th>
                      <th>VEs</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeMethod.options.map(opt => {
                      const ok = balance >= opt.requiredVEs;
                      return (
                        <tr key={opt.id}>
                          <td className={ok ? styles.tdBold : ""}>{opt.currency}{opt.amount}</td>
                          <td>{opt.requiredVEs.toLocaleString("en-IN")}</td>
                          <td>
                            {ok
                              ? <span className={styles.pillGreen}>✓ Eligible</span>
                              : <span className={styles.pillGray}>Locked</span>
                            }
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <TrustSection />
              <PayoutFAQ />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <RedemptionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        method={activeMethod}
        option={selectedOption}
        balance={balance}
        onConfirm={handleConfirmRedemption}
      />
      <SuccessModal
        isOpen={!!resultState}
        state={resultState}
        result={resultData}
        onClose={() => { setResultState(null); setResultData(null); }}
        onRetry={() => { setResultState(null); setResultData(null); setModalOpen(true); }}
      />
    </div>
  );
}

function genRef() {
  return "VLR-" + Math.random().toString(36).slice(2,8).toUpperCase();
}
