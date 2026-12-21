'use client'

import { useEffect, useState } from "react";


type UseCountUpProps = {
  target: string;
  visible: boolean;
  duration?: number;
};

export function useCountUp(
  length: number,
  statsVisible: boolean,
  { target, visible, duration = 1400 }: UseCountUpProps,
) {
  const [count, setCount] = useState<string>("");

  useEffect(() => {
    if (!visible) return;
    const numeric = parseInt(target.replace(/\D/g, ""), 10);
    if (isNaN(numeric)) {
      setCount(target);
      return;
    }
    let start = 0;
    const step = numeric / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= numeric) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(
          Math.floor(start).toLocaleString() +
            (target.includes("+") ? "+" : target.includes("%") ? "%" : ""),
        );
      }
    }, 16);
    return () => clearInterval(timer);
  }, [visible, target, duration]);
  return count;
}