'use client';

import { useCounter } from '@/components/CounterContext';

export default function ContextCounterButton() {
  const { count, setCount } = useCounter();
  return <button onClick={() => setCount(count + 1)}>Zwiększ (kontekst)</button>;
}

<span className="highlight">Ważna informacja</span>
