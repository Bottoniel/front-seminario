
import { create } from 'zustand';

interface  ActionStore {
  isClick : boolean;
  setClick: (isClick: boolean) => void;
  clickResult : boolean;
  setClickResult: (res: boolean) => void;
}


export const useActionStore = create<ActionStore>() ((set) => ({
  isClick: false,
  clickResult: false,
  setClick: (isClick: boolean) => set({ isClick}),
  setClickResult: (clickResult: boolean) => set({ clickResult}),
}))
