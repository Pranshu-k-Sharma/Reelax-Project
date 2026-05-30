import { useMemo, useState } from 'react';
import Button from '../common/Button';
import { BASE_PRICE, COUPONS, TAX_RATE, WALLET_BALANCE } from '../../data/orderSummary';
import { formatCurrency } from '../../utils/formatCurrency';
import './OrderSummary.css';

export default function OrderSummary({ onProceed, onUpgradePlan }) {
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [couponInput, setCouponInput] = useState('');
  const [walletApplied, setWalletApplied] = useState(false);
  const [couponOpen, setCouponOpen] = useState(true);
  const [couponMessage, setCouponMessage] = useState('WELCOME20 is selected by default.');

  const activeCoupon = useMemo(
    () => COUPONS.find((coupon) => coupon.code === selectedCoupon) ?? null,
    [selectedCoupon],
  );

  const discountAmount = activeCoupon ? BASE_PRICE * activeCoupon.discount : 0;
  const walletDeduction = walletApplied ? WALLET_BALANCE : 0;
  const subtotal = BASE_PRICE - discountAmount - walletDeduction;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  function handleApplyCoupon() {
    const normalizedInput = couponInput.trim().toUpperCase();

    if (!normalizedInput) {
      setCouponMessage('Enter a coupon code to apply it.');
      return;
    }

    const matchedCoupon = COUPONS.find((coupon) => coupon.code === normalizedInput);
    if (matchedCoupon) {
      setSelectedCoupon(matchedCoupon.code);
      setCouponInput('');
      setCouponMessage(`${matchedCoupon.code} has been applied.`);
      return;
    }

    setCouponMessage('That coupon code is not available.');
  }

  function handleCouponSelect(code) {
    setSelectedCoupon(code);
    setCouponMessage(`${code} is selected.`);
  }

  function handleProceed() {
    if (typeof onProceed === 'function') {
      onProceed({ selectedCoupon, activeCoupon, walletApplied, subtotal, tax, total });
    }
  }

  function handleUpgrade() {
    if (typeof onUpgradePlan === 'function') {
      onUpgradePlan();
    }
  }

  return (
    <aside className="summary-card" aria-labelledby="summary-title">
      <div className="summary-card__header">
        <h2 id="summary-title" className="summary-card__title">Order Summary</h2>
        <p className="summary-card__subtitle">Review the plan, wallet balance, and discounts before continuing.</p>
      </div>

      <section className="plan-card" aria-label="Selected plan">
        <div className="plan-card__price-block">
          <div className="plan-card__price">₹{formatCurrency(BASE_PRICE)}<span>/month</span></div>
        </div>
        <div className="plan-card__details">
          <span className="plan-card__eyebrow">Selected Plan</span>
          <strong className="plan-card__name">Startup</strong>
          <p className="plan-card__caption">Includes 5,000 credits/mo.</p>
        </div>
      </section>

      <Button variant="outline" fullWidth iconLeft="+" onClick={handleUpgrade}>Upgrade to Growth Plan</Button>

      <section className="wallet-card" aria-label="Wallet balance">
        <div className="wallet-card__meta">
          <span className="wallet-card__icon" aria-hidden="true">💳</span>
          <div>
            <div className="wallet-card__title">Wallet Balance</div>
            <div className="wallet-card__subtitle">₹{formatCurrency(WALLET_BALANCE)} available</div>
          </div>
        </div>
        <Button variant="link" onClick={() => setWalletApplied((current) => !current)}>
          {walletApplied ? 'Remove' : 'Apply'}
        </Button>
      </section>

      <section className="coupon-section">
        <button className="coupon-section__header" type="button" onClick={() => setCouponOpen((current) => !current)}>
          <span className="coupon-section__header-left">
            <span aria-hidden="true">🏷️</span>
            <span>Apply Coupon</span>
          </span>
          <span aria-hidden="true">{couponOpen ? '▲' : '▼'}</span>
        </button>

        {couponOpen ? (
          <div className="coupon-section__body">
            <div className="coupon-section__apply-row">
              <input
                className="coupon-section__input"
                type="text"
                value={couponInput}
                onChange={(event) => setCouponInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    handleApplyCoupon();
                  }
                }}
                placeholder="Enter coupon code"
              />
              <Button variant="link" onClick={handleApplyCoupon}>Apply</Button>
            </div>

            <p className="coupon-section__message" aria-live="polite">{couponMessage}</p>

            <div className="coupon-options" role="radiogroup" aria-label="Coupon options">
              {COUPONS.map((coupon) => {
                const isSelected = selectedCoupon === coupon.code;
                return (
                  <button
                    key={coupon.code}
                    type="button"
                    className={`coupon-option ${isSelected ? 'coupon-option--selected' : ''}`}
                    onClick={() => handleCouponSelect(coupon.code)}
                    aria-pressed={isSelected}
                  >
                    <span className={`coupon-option__radio ${isSelected ? 'coupon-option__radio--selected' : ''}`} aria-hidden="true" />
                    <span className="coupon-option__content">
                      <strong>{coupon.code}</strong>
                      <span>{coupon.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      <section className="price-breakdown" aria-label="Price breakdown">
        <div className="price-row"><span>Subtotal</span><span>₹{formatCurrency(BASE_PRICE)}</span></div>
        {discountAmount > 0 ? <div className="price-row price-row--success"><span>Coupon discount</span><span>-₹{formatCurrency(discountAmount)}</span></div> : null}
        {walletApplied ? <div className="price-row price-row--success"><span>Wallet deduction</span><span>-₹{formatCurrency(walletDeduction)}</span></div> : null}
        <div className="price-row"><span>Tax (18% GST)</span><span>₹{formatCurrency(tax)}</span></div>
      </section>

      <div className="total-row">
        <span>Total due today</span>
        <strong>₹{formatCurrency(total)}</strong>
      </div>

      <Button variant="primary" fullWidth className="summary-card__cta" onClick={handleProceed}>Proceed to Payment</Button>
    </aside>
  );
}