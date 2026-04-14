import TemperatureConverter from "@/components/TemperatureConverter /TemperatureConverter";
import styles from "./page.module.css";
import GreetingCard from "@/components/GreetingCard/GreetingCard";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <GreetingCard />
          <TemperatureConverter />
        </div>
      </main>
    </div>
  );
}
