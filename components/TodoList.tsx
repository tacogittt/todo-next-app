'use client';

import { Todo, FilterType } from '@/types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  filter: FilterType;
  editingId: string | null;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
  onCancelEdit: () => void;
}

const filterLabels: Record<FilterType, string> = {
  all: 'すべて',
  active: '進行中',
  completed: '完了済み',
};

export default function TodoList({
  todos,
  filter,
  editingId,
  onToggle,
  onDelete,
  onEdit,
  onUpdate,
  onCancelEdit,
}: TodoListProps) {
  const hasItems = todos.length > 0;

  return (
    <div className="flex-1 overflow-y-auto max-h-[450px] bg-white/50 dark:bg-gray-900/50 p-3 custom-scrollbar">
      <ul className="space-y-0">
        {!hasItems && (
          <li className="flex flex-col items-center justify-center py-16 gap-4">
            <span className="text-6xl opacity-50">📝</span>
            <p className="text-base text-gray-600 dark:text-gray-400 font-medium">
              {todos.length === 0
                ? 'まだタスクがありません。追加してみましょう！'
                : `${filterLabels[filter]}のタスクはありません`}
            </p>
          </li>
        )}
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditing={editingId === todo.id}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
            onUpdate={onUpdate}
            onCancelEdit={onCancelEdit}
          />
        ))}
      </ul>
    </div>
  );
}
