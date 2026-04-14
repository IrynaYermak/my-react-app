"use client";

import css from "./TemperatureConverter.module.css";
import { useState } from "react";

export default function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleSubmit = (e: React.ChangeEvent) => {
    e.preventDefault();
    const fahrenheitValue = (parseFloat(celsius) * 9) / 5 + 32;
    setFahrenheit(fahrenheitValue.toFixed(0));
  };

  const reset = (e: React.ClickEvent) => {
    setCelsius("");
    setFahrenheit("");
  };

  const temp = Number(fahrenheit);
  // let emoji;
  // if (temp < 32) emoji = "🥶";
  // else if (temp < 50) emoji = "❄️";
  // else if (temp < 68) emoji = "🌤️";
  // else if (temp < 77) emoji = "🙂";
  // else if (temp < 86) emoji = "😎";
  // else if (temp < 95) emoji = "🔥";
  // else emoji = "🥵";

  const ranges = [
    { limit: 32, emoji: "🥶" },
    { limit: 50, emoji: "❄️" },
    { limit: 68, emoji: "🌤️" },
    { limit: 77, emoji: "🙂" },
    { limit: 86, emoji: "😎" },
    { limit: 95, emoji: "🔥" },
  ];

  const emoji = ranges.find((range) => temp < range.limit)?.emoji || "🥵";

  return (
    <div className={css.container}>
      <h2>Convert the temperature</h2>
      <form onSubmit={handleSubmit}>
        <input
          className={css.input}
          type="number"
          placeholder="Celsius temperature"
          onChange={(e) => setCelsius(e.target.value)}
          min="0"
          inputMode="numeric"
          pattern="[0-9]*"
        />
        <button type="submit" className={css.button}>
          Count
        </button>
        <button type="reset" onClick={reset}>
          Reset
        </button>
      </form>
      <p>
        In {celsius} Celsius, that&#39;s {fahrenheit} degrees Fahrenheit {emoji}
        .
      </p>
    </div>
  );
}
