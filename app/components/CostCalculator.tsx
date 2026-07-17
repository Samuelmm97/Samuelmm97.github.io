"use client";

import { useMemo, useState } from "react";

type Fields = {
  hardware: string;
  months: string;
  watts: string;
  hours: string;
  rate: string;
  hosted: string;
  credit: string;
};

const initialFields: Fields = {
  hardware: "",
  months: "",
  watts: "",
  hours: "",
  rate: "",
  hosted: "",
  credit: "",
};

function numberFrom(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function CostCalculator() {
  const [fields, setFields] = useState(initialFields);

  const results = useMemo(() => {
    const hardware = numberFrom(fields.hardware);
    const months = numberFrom(fields.months);
    const watts = numberFrom(fields.watts);
    const hours = numberFrom(fields.hours);
    const rate = numberFrom(fields.rate);
    const hosted = numberFrom(fields.hosted);
    const credit = numberFrom(fields.credit);

    const amortizedHardware = months > 0 ? hardware / months : 0;
    const energy = (watts / 1000) * hours * 30.4375 * rate;
    const local = Math.max(0, amortizedHardware + energy - credit);
    const difference = hosted - local;
    const hasInput = Object.values(fields).some((value) => value.trim() !== "");

    return { amortizedHardware, energy, local, hosted, difference, hasInput };
  }, [fields]);

  const update = (field: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  return (
    <section className="calculator" aria-labelledby="calculator-title">
      <div className="calculator-heading">
        <p className="section-label">Use your own assumptions</p>
        <h2 id="calculator-title">Local compute cost worksheet</h2>
        <p>
          This calculator starts empty. It contains none of my hardware costs, energy data, rental
          earnings, or usage history.
        </p>
      </div>

      <div className="calculator-grid">
        <div className="calculator-inputs">
          <label>
            Hardware cost
            <span>$</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              value={fields.hardware}
              onChange={(event) => update("hardware", event.target.value)}
              placeholder="Enter a value"
            />
          </label>
          <label>
            Amortization period
            <span>months</span>
            <input
              inputMode="numeric"
              type="number"
              min="1"
              value={fields.months}
              onChange={(event) => update("months", event.target.value)}
              placeholder="Enter months"
            />
          </label>
          <label>
            Average system draw
            <span>watts</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              value={fields.watts}
              onChange={(event) => update("watts", event.target.value)}
              placeholder="Enter watts"
            />
          </label>
          <label>
            Active use per day
            <span>hours</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              max="24"
              value={fields.hours}
              onChange={(event) => update("hours", event.target.value)}
              placeholder="Enter hours"
            />
          </label>
          <label>
            Electricity rate
            <span>$/kWh</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              step="0.01"
              value={fields.rate}
              onChange={(event) => update("rate", event.target.value)}
              placeholder="Enter a rate"
            />
          </label>
          <label>
            Comparable hosted or API cost
            <span>$/month</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              value={fields.hosted}
              onChange={(event) => update("hosted", event.target.value)}
              placeholder="Enter a value"
            />
          </label>
          <label>
            Optional compute rental credit
            <span>$/month</span>
            <input
              inputMode="decimal"
              type="number"
              min="0"
              value={fields.credit}
              onChange={(event) => update("credit", event.target.value)}
              placeholder="Enter a value"
            />
          </label>
        </div>

        <div className="calculator-results" aria-live="polite">
          {results.hasInput ? (
            <>
              <div>
                <span>Hardware per month</span>
                <strong>{money(results.amortizedHardware)}</strong>
              </div>
              <div>
                <span>Energy per month</span>
                <strong>{money(results.energy)}</strong>
              </div>
              <div className="result-primary">
                <span>Estimated net local cost</span>
                <strong>{money(results.local)}</strong>
              </div>
              <div>
                <span>Comparable hosted cost</span>
                <strong>{money(results.hosted)}</strong>
              </div>
              <div className="result-difference">
                <span>Hosted minus local</span>
                <strong>{money(results.difference)}</strong>
              </div>
            </>
          ) : (
            <p>Enter your assumptions to compare an amortized local setup with a hosted service.</p>
          )}
        </div>
      </div>
    </section>
  );
}
