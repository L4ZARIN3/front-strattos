import { create } from "zustand";
import { persist } from "zustand/middleware";
import { verifyPendingActionsRequest } from "../services/register.service";
import { PendingAction } from "../types/confirmation.type";

interface RegisterStore {
  isLoading: boolean;

  isPendingRegister: boolean;

  emailIsPending: boolean;
  phoneIsPending: boolean;

  emailResendUntil: number | null;
  phoneResendUntil: number | null;

  emailAutoSendAllowed: boolean;
  phoneAutoSendAllowed: boolean;

  setLoading: (loading: boolean) => void;

  checkRegisterPending: () => Promise<PendingAction>;

  setPendingRegister: (isPendingRegister: boolean) => void;

  setEmailIsPending: (pending: boolean) => void;
  setPhoneIsPending: (pending: boolean) => void;

  setEmailResendCooldown: (seconds: number) => void;
  clearEmailResendCooldown: () => void;

  setPhoneResendCooldown: (seconds: number) => void;
  clearPhoneResendCooldown: () => void;

  setEmailAutoSendAllowed: (allowed: boolean) => void;
  setPhoneAutoSendAllowed: (allowed: boolean) => void;

  consumeEmailAutoSend: () => boolean;
  consumePhoneAutoSend: () => boolean;

  getEmailCooldownSecondsLeft: () => number;
  getPhoneCooldownSecondsLeft: () => number;

  clearPersistedStore: () => void; // <-- novo método
}

export const useRegisterStore = create<RegisterStore>()(
  persist(
    (set, get) => ({
      isLoading: false,

      isPendingRegister: false,

      emailIsPending: false,
      phoneIsPending: false,

      emailResendUntil: null,
      phoneResendUntil: null,

      emailAutoSendAllowed: false,
      phoneAutoSendAllowed: false,

      setLoading: (loading: boolean) => set({ isLoading: loading }),

      checkRegisterPending: async (): Promise<PendingAction> => {
        const response = await verifyPendingActionsRequest();
        return response.data as PendingAction;
      },

      setPendingRegister: (isPendingRegister: boolean) => set({ isPendingRegister }),

      setEmailIsPending: (pending: boolean) => set({ emailIsPending: pending }),
      setPhoneIsPending: (pending: boolean) => set({ phoneIsPending: pending }),

      setEmailResendCooldown: (seconds: number) => {
        const until = Date.now() + seconds * 1000;
        set({ emailResendUntil: until });
      },

      clearEmailResendCooldown: () => set({ emailResendUntil: null }),

      setPhoneResendCooldown: (seconds: number) => {
        const until = Date.now() + seconds * 1000;
        set({ phoneResendUntil: until });
      },

      clearPhoneResendCooldown: () => set({ phoneResendUntil: null }),

      setEmailAutoSendAllowed: (allowed: boolean) =>
        set({ emailAutoSendAllowed: allowed }),

      setPhoneAutoSendAllowed: (allowed: boolean) =>
        set({ phoneAutoSendAllowed: allowed }),

      getEmailCooldownSecondsLeft: () => {
        const { emailResendUntil } = get();
        if (!emailResendUntil) return 0;
        return Math.max(0, Math.ceil((emailResendUntil - Date.now()) / 1000));
      },

      getPhoneCooldownSecondsLeft: () => {
        const { phoneResendUntil } = get();
        if (!phoneResendUntil) return 0;
        return Math.max(0, Math.ceil((phoneResendUntil - Date.now()) / 1000));
      },

      consumeEmailAutoSend: () => {
        const { emailAutoSendAllowed } = get();
        if (emailAutoSendAllowed) {
          set({ emailAutoSendAllowed: false });
        }
        return emailAutoSendAllowed;
      },

      consumePhoneAutoSend: () => {
        const { phoneAutoSendAllowed } = get();
        if (phoneAutoSendAllowed) {
          set({ phoneAutoSendAllowed: false });
        }
        return phoneAutoSendAllowed;
      },

      clearPersistedStore: () => {
        // limpa o storage persistido
        useRegisterStore.persist.clearStorage();
        // reseta manualmente o estado in-memory
        set({
          isLoading: false,
          isPendingRegister: false,
          emailIsPending: false,
          phoneIsPending: false,
          emailResendUntil: null,
          phoneResendUntil: null,
          emailAutoSendAllowed: false,
          phoneAutoSendAllowed: false,
        });
      },
    }),
    {
      name: "auth-storage-register",
      partialize: (state) => ({
        isPendingRegister: state.isPendingRegister,
        emailIsPending: state.emailIsPending,
        phoneIsPending: state.phoneIsPending,
        emailResendUntil: state.emailResendUntil,
        phoneResendUntil: state.phoneResendUntil,
        emailAutoSendAllowed: state.emailAutoSendAllowed,
        phoneAutoSendAllowed: state.phoneAutoSendAllowed,
      }),
    }
  )
);
