"use client";

import { FormEvent, useState } from "react";

type Calculation = {
  first: number;
  second: number;
  sum: number;
  difference: number;
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 10,
  }).format(value);
}

export default function Home() {
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [calculation, setCalculation] = useState<Calculation | null>(null);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const first = Number(firstValue);
    const second = Number(secondValue);

    if (!firstValue.trim() || !secondValue.trim()) {
      setError("Enter a value in both fields to continue.");
      setCalculation(null);
      return;
    }

    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      setError("Use numbers only. Decimals and negative values are supported.");
      setCalculation(null);
      return;
    }

    setError("");
    setCalculation({
      first,
      second,
      sum: first + second,
      difference: first - second,
    });
  }

  function handleReset() {
    setFirstValue("");
    setSecondValue("");
    setCalculation(null);
    setError("");
  }

  return (
    <main className="calculator-shell">
      <div className="ambient-glow ambient-glow-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-right" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="/" aria-label="Nexum home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <span>NEXUM</span>
        </a>
        <span className="system-status">
          <span className="status-dot" aria-hidden="true" />
          ONLINE
        </span>
      </header>

      <section className="hero-section" aria-labelledby="page-title">
        <div className="eyebrow">ARITHMETIC / 001</div>
        <h1 id="page-title">
          Make numbers
          <span>move.</span>
        </h1>
        <p className="hero-copy">
          A focused space for quick calculations. Enter two values to reveal
          their relationship.
        </p>
      </section>

      <div className="workspace-grid">
        <section className="input-panel panel-surface" aria-labelledby="input-title">
          <div className="panel-heading">
            <div>
              <span className="panel-kicker">INPUT SEQUENCE</span>
              <h2 id="input-title">Choose your values</h2>
            </div>
            <span className="step-count">01 — 02</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="input-stack">
              <label className="number-field">
                <span className="field-label">
                  <span className="field-index">01</span>
                  First number
                </span>
                <input
                  aria-describedby={error ? "form-error" : undefined}
                  aria-invalid={Boolean(error)}
                  inputMode="decimal"
                  onChange={(event) => setFirstValue(event.target.value)}
                  placeholder="00.00"
                  step="any"
                  type="number"
                  value={firstValue}
                />
              </label>

              <div className="operator-line" aria-hidden="true">
                <span />
                <span>+</span>
                <span />
              </div>

              <label className="number-field">
                <span className="field-label">
                  <span className="field-index">02</span>
                  Second number
                </span>
                <input
                  aria-describedby={error ? "form-error" : undefined}
                  aria-invalid={Boolean(error)}
                  inputMode="decimal"
                  onChange={(event) => setSecondValue(event.target.value)}
                  placeholder="00.00"
                  step="any"
                  type="number"
                  value={secondValue}
                />
              </label>
            </div>

            {error && (
              <p className="form-error" id="form-error" role="alert">
                <span aria-hidden="true">!</span>
                {error}
              </p>
            )}

            <div className="form-actions">
              <button className="calculate-button" type="submit">
                Calculate
                <span aria-hidden="true">↗</span>
              </button>
              <button className="reset-button" onClick={handleReset} type="button">
                Reset
              </button>
            </div>
          </form>

          <p className="keyboard-hint">
            <kbd>ENTER</kbd>
            to calculate
          </p>
        </section>

        <section
          className={`results-panel panel-surface ${calculation ? "has-results" : ""}`}
          aria-live="polite"
          aria-labelledby="results-title"
        >
          <div className="panel-heading">
            <div>
              <span className="panel-kicker">OUTPUT / LIVE</span>
              <h2 id="results-title">Your results</h2>
            </div>
            <span className="result-icon" aria-hidden="true">✦</span>
          </div>

          {calculation ? (
            <div className="result-stack">
              <article className="result-card result-card-primary">
                <div className="result-card-topline">
                  <span>SUM</span>
                  <span>ADD / 01</span>
                </div>
                <div className="result-equation">
                  {formatNumber(calculation.first)} + {formatNumber(calculation.second)}
                </div>
                <strong>{formatNumber(calculation.sum)}</strong>
              </article>
              <article className="result-card result-card-secondary">
                <div className="result-card-topline">
                  <span>DIFFERENCE</span>
                  <span>SUBTRACT / 02</span>
                </div>
                <div className="result-equation">
                  {formatNumber(calculation.first)} − {formatNumber(calculation.second)}
                </div>
                <strong>{formatNumber(calculation.difference)}</strong>
              </article>
            </div>
          ) : (
            <div className="empty-results">
              <div className="signal-orbit" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <p>Results will appear here</p>
              <span>Awaiting your sequence</span>
            </div>
          )}
        </section>
      </div>

      <footer className="footer-note">
        <span>PRECISION ENGINE / READY</span>
        <span>© 2024 NEXUM SYSTEMS</span>
      </footer>
    </main>
  );
}
