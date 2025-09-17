import { create } from 'zustand';

interface SessionState {
  selectedUser?: string;
  pin: string;
  isAuthed: boolean;
  shakeDots: boolean;
}

interface SessionActions {
  selectUser: (name: string) => void;
  typeDigit: (digit: string) => void;
  backspace: () => void;
  resetPin: () => void;
  setAuthed: (authed: boolean) => void;
  setShakeDots: (shake: boolean) => void;
}

type SessionStore = SessionState & SessionActions;

const MAX_PIN_LENGTH = 4;
const DEMO_PIN = process.env.NEXT_PUBLIC_DEMO_PIN || '1234';

export const useSessionStore = create<SessionStore>((set, get) => ({
  selectedUser: undefined,
  pin: '',
  isAuthed: false,
  shakeDots: false,

  selectUser: (name: string) => {
    set({ selectedUser: name, pin: '', isAuthed: false, shakeDots: false });
  },

  typeDigit: (digit: string) => {
    const { pin } = get();
    if (pin.length < MAX_PIN_LENGTH) {
      const newPin = pin + digit;
      set({ pin: newPin });

      // Check PIN when it reaches max length
      if (newPin.length === MAX_PIN_LENGTH) {
        setTimeout(() => {
          if (newPin === DEMO_PIN) {
            set({ isAuthed: true });
          } else {
            // Wrong PIN - shake and clear
            set({ shakeDots: true });
            setTimeout(() => {
              set({ pin: '', shakeDots: false });
            }, 500);
          }
        }, 100);
      }
    }
  },

  backspace: () => {
    const { pin } = get();
    if (pin.length > 0) {
      set({ pin: pin.slice(0, -1) });
    }
  },

  resetPin: () => {
    set({ pin: '', shakeDots: false });
  },

  setAuthed: (authed: boolean) => {
    set({ isAuthed: authed });
  },

  setShakeDots: (shake: boolean) => {
    set({ shakeDots: shake });
  },
}));
