'use client';

import { useTodos } from '@/hooks/useTodos';
import { useDarkMode } from '@/hooks/useDarkMode';
import TodoInput from '@/components/TodoInput';
import FilterButtons from '@/components/FilterButtons';
import TodoList from '@/components/TodoList';

export default function Home() {
  const {
    filter,
    setFilter,
    editingId,
    setEditingId,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    getFilteredTodos,
    getRemainingCount,
    getCompletedCount,
  } = useTodos();

  const { darkMode, toggleDarkMode } = useDarkMode();

  const filteredTodos = getFilteredTodos();
  const remainingCount = getRemainingCount();
  const completedCount = getCompletedCount();

  const handleClearCompleted = () => {
    if (completedCount === 0) return;
    if (confirm(`完了済みのタスク ${completedCount} 件を削除しますか？`)) {
      clearCompleted();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 dark:from-gray-900 dark:via-gray-800 dark:to-black transition-colors duration-500">
      <div className="w-full max-width-[600px] max-w-2xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <header className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b-2 border-purple-500/20 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-purple-800 opacity-80"></div>
          <div className="flex justify-between items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
              TODOリスト
            </h1>
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-full text-sm font-semibold shadow-md">
                {remainingCount} 件の未完了
              </span>
              <button
                onClick={toggleDarkMode}
                className="p-2.5 bg-white/90 dark:bg-gray-700/90 border-2 border-transparent rounded-xl text-xl shadow-sm transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-800 hover:text-white hover:border-purple-500 hover:shadow-purple-500/30 hover:shadow-lg hover:-translate-y-0.5"
                aria-label="ダークモード切替"
              >
                {darkMode ? '🌙' : '☀️'}
              </button>
            </div>
          </div>
        </header>

        {/* Input Section */}
        <section className="p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md">
          <TodoInput onAdd={addTodo} />
        </section>

        {/* Filter Navigation */}
        <FilterButtons currentFilter={filter} onFilterChange={setFilter} />

        {/* TODO List */}
        <TodoList
          todos={filteredTodos}
          filter={filter}
          editingId={editingId}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={setEditingId}
          onUpdate={updateTodo}
          onCancelEdit={() => setEditingId(null)}
        />

        {/* Footer */}
        <footer className="p-5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-t border-purple-500/20">
          <button
            onClick={handleClearCompleted}
            disabled={completedCount === 0}
            className="w-full py-3.5 bg-transparent border-2 border-red-500 rounded-xl text-red-500 text-sm font-semibold transition-all duration-300 hover:bg-red-500 hover:text-white hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-red-500"
          >
            完了済みを削除
          </button>
        </footer>
      </div>
    </div>
  );
}
