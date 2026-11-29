import { useMemo, useState } from "react";
import "./IpotekaCalculator.css";

function formatRub(value) {
  return value.toLocaleString("ru-RU", { maximumFractionDigits: 0 }) + " ₽";
}

function IpotekaCalculator({ price }) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(12);

  const { loanAmount, monthlyPayment, totalPayment, totalInterest } =
    useMemo(() => {
      const down = (price * downPaymentPercent) / 100;
      const loan = price - down;
      const months = years * 12;
      const monthlyRate = rate / 100 / 12;

      function calcMonthlyPayment(loan, monthlyRate, months) {
        if (monthlyRate === 0) return loan / months;
        const coeff = Math.pow(1 + monthlyRate, months);
        return (loan * monthlyRate * coeff) / (coeff - 1);
      }

      const payment = calcMonthlyPayment(loan, monthlyRate, months);

      const total = payment * months;
      return {
        loanAmount: loan,
        monthlyPayment: payment,
        totalPayment: total,
        totalInterest: total - loan,
      };
    }, [price, downPaymentPercent, years, rate]);

  return (
    <section className="mortgage">
      <h2 className="mortgage-title">Ипотека</h2>

      <div className="mortgage-controls">
        <label className="mortgage-field">
          <span>
            Первоначальный взнос: <strong>{downPaymentPercent}%</strong>
          </span>
          <input
            type="range"
            min="0"
            max="90"
            step="5"
            value={downPaymentPercent}
            onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
          />
          <span className="mortgage-hint">
            {formatRub((price * downPaymentPercent) / 100)}
          </span>
        </label>

        <label className="mortgage-field">
          <span>
            Срок: <strong>{years} лет</strong>
          </span>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </label>

        <label className="mortgage-field">
          <span>
            Ставка: <strong>{rate}%</strong>
          </span>
          <input
            type="range"
            min="3"
            max="25"
            step="0.5"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="mortgage-results">
        <div className="mortgage-result">
          <span>Сумма кредита</span>
          <strong>{formatRub(loanAmount)}</strong>
        </div>
        <div className="mortgage-result mortgage-result-main">
          <span>Ежемесячный платёж</span>
          <strong>{formatRub(monthlyPayment)}</strong>
        </div>
        <div className="mortgage-result">
          <span>Общая сумма выплат</span>
          <strong>{formatRub(totalPayment)}</strong>
        </div>
        <div className="mortgage-result">
          <span>Переплата</span>
          <strong>{formatRub(totalInterest)}</strong>
        </div>
      </div>

      <p className="mortgage-note">
        Расчёт предварительный. Точные условия уточняйте у банка.
      </p>
    </section>
  );
}

export default IpotekaCalculator;
