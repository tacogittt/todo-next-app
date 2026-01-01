'use client';

import { useState, FormEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="今日は何をしますか？"
        className="flex-1 px-5 py-4 text-base font-medium border-2 border-transparent rounded-xl bg-white/95 dark:bg-gray-800/95 text-gray-900 dark:text-gray-100 shadow-sm transition-all duration-300 focus:border-purple-500 focus:shadow-purple-500/30 focus:shadow-lg focus:-translate-y-0.5 outline-none placeholder-gray-400"
        autoComplete="off"
      />
      <button
        type="submit"
        className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-xl text-base font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
      >
        追加
      </button>
    </form>
  );
}
