import { useState } from 'react';

export const useCounter = (initialValue) => {
  const [count, setCount] = useState(initialValue);

  const increase = () => setCount(prev => prev + 1);
  const decrease = () => setCount(prev => (prev > 0 ? prev - 1 : 0)); // 0-க்குக் கீழ் போகாது
  const reset = () => setCount(initialValue);

  return { count, increase, decrease, reset };
};