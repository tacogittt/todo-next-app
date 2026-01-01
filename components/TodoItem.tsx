'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  isEditing: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onCancelEdit: () => void;
}

export default function TodoItem({
  todo,
  isEditing,
  onToggle,
  onDelete,
  onEdit,
  onUpdate,
  onCancelEdit,
}: TodoItemProps) {
  const [editText, setEditText] = useState(todo.text);
  const [isDeleting, setIsDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(todo.id);
    }, 300);
  };

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
    }
    onCancelEdit();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleUpdate();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      onCancelEdit();
    }
  };

  return (
    <li
      className={`flex items-center gap-3 p-4 mb-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-xl border border-transparent shadow-sm relative overflow-hidden transition-all duration-300 hover:bg-white/70 dark:hover:bg-gray-700/70 hover:border-purple-500 hover:shadow-md hover:translate-x-1 group ${
        isDeleting ? 'animate-slide-out' : 'animate-slide-in'
      }`}
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-600 to-purple-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-6 h-6 cursor-pointer accent-purple-600 flex-shrink-0"
      />

      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleUpdate}
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-2 text-base border-2 border-purple-500 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none"
        />
      ) : (
        <span
          onDoubleClick={() => onEdit(todo.id)}
          className={`flex-1 text-base font-medium transition-all duration-300 ${
            todo.completed
              ? 'line-through text-gray-400 dark:text-gray-500'
              : 'text-gray-900 dark:text-gray-100'
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => onEdit(todo.id)}
          className="p-2 bg-white/90 dark:bg-gray-700/90 border border-purple-500/20 rounded-lg text-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-800 hover:text-white hover:border-transparent hover:scale-110"
          aria-label="タスクを編集"
        >
          ✏️
        </button>
        <button
          onClick={handleDelete}
          className="p-2 bg-white/90 dark:bg-gray-700/90 border border-purple-500/20 rounded-lg text-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-800 hover:text-white hover:border-transparent hover:scale-110"
          aria-label="タスクを削除"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
