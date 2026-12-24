import { useState } from "react";
import { NumberTicker } from "../components";

export function NumberDemo() {
  const [value, setValue] = useState(128450);

  return (
    <div className="demo-number">
      <div className="number-cards">
        <div className="number-card">
          <span className="number-label">整数</span>
          <NumberTicker value={value} format={{ maximumFractionDigits: 0 }} />
        </div>
        <div className="number-card number-card--accent">
          <span className="number-label">人民币</span>
          <NumberTicker
            value={value}
            format={{ style: "currency", currency: "CNY", maximumFractionDigits: 0 }}
          />
        </div>
        <div className="number-card">
          <span className="number-label">紧凑记法</span>
          <NumberTicker value={value} format={{ notation: "compact", maximumFractionDigits: 1 }} />
        </div>
      </div>
      <div className="demo-row demo-row--center">
        <button type="button" className="at-btn at-btn--sm" onClick={() => setValue((v) => v - 1)}>
          −1
        </button>
        <button type="button" className="at-btn at-btn--sm" onClick={() => setValue((v) => v + 1)}>
          +1
        </button>
        <button type="button" className="at-btn at-btn--sm" onClick={() => setValue((v) => v + 10000)}>
          +10,000
        </button>
        <button
          type="button"
          className="at-btn at-btn--sm at-btn--primary"
          onClick={() => setValue(Math.floor(10000 + Math.random() * 900000))}
        >
          随机数值
        </button>
      </div>
    </div>
  );
}
