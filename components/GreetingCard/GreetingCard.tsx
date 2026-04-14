"use client";

import css from "./GreetingCard.module.css";
import { useState } from "react";

export default function GreetingCard() {
  const [name, setName] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const handleSubmit = (e: React.ChangeEvent) => {
    e.preventDefault();
    setSubmittedName(name);
    setName("");
  };
  return (
    <div className={css.card}>
      {submittedName ? (
        <h2>Hello, {submittedName}!</h2>
      ) : (
        <h2>Enter your name</h2>
      )}
      <form onSubmit={handleSubmit}>
        <input
          className={css.input}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <button type="submit" className={css.button}>
          Greet Me!
        </button>
      </form>
    </div>
  );
}
