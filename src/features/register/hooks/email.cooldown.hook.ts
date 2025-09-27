import { useEffect, useState } from "react";
import { useRegisterStore } from "../store/register.store";

export function useEmailCooldown() {

  const getEmailCooldownSecondsLeft = useRegisterStore(
    (s) => s.getEmailCooldownSecondsLeft
  );
  const [cooldown, setCooldown] = useState(getEmailCooldownSecondsLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setCooldown(getEmailCooldownSecondsLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [getEmailCooldownSecondsLeft]);

  return cooldown;
}