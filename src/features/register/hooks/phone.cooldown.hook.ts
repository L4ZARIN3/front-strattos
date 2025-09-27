import { useEffect, useState } from "react";
import { useRegisterStore } from "../store/register.store";

export function usePhoneCooldown() {

  const getPhoneCooldownSecondsLeft = useRegisterStore(
    (s) => s.getPhoneCooldownSecondsLeft
  );
  const [cooldown, setCooldown] = useState(getPhoneCooldownSecondsLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setCooldown(getPhoneCooldownSecondsLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [getPhoneCooldownSecondsLeft]);

  return cooldown;
}