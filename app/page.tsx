'use client';

import { useState } from 'react';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import TodoFilter from '@/components/TodoFilter';
import { Todo, FilterType } from '@/types';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  function addTodo(text: string) {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function editTodo(id: string, newText: string) {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-indigo-600 tracking-tight mb-2">
            My Todos
          </h1>
          <p className="text-gray-500 text-sm">
            Stay organized, stay productive
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Input */}
          <div className="p-6 border-b border-gray-100">
            <TodoInput onAdd={addTodo} />
          </div>

          {/* Filter */}
          {todos.length > 0 && (
            <div className="px-6 py-3 border-b border-gray-100 bg-gray-50">
              <TodoFilter
                filter={filter}
                onFilterChange={setFilter}
                activeCount={activeCount}
                completedCount={completedCount}
                totalCount={todos.length}
              />
            </div>
          )}

          {/* List */}
          <div className="divide-y divide-gray-100">
            {filteredTodos.length === 0 ? (
              <div className="py-16 text-center">
                <div className="text-5xl mb-4">
                  {filter === 'completed' ? '🎉' : filter === 'active' ? '✅' : '📝'}
                </div>
                <p className="text-gray-400 font-medium">
                  {filter === 'completed'
                    ? 'No completed tasks yet'
                    : filter === 'active'
                    ? 'No active tasks!'
                    : 'Add your first task above'}
                </p>
              </div>
            ) : (
              <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            )}
          </div>

          {/* Footer */}
          {todos.length > 0 && (
            <div className="px-6 py-4 bg-gray-50 flex items-center justify-between border-t border-gray-100">
              <span className="text-sm text-gray-500">
                {activeCount} task{activeCount !== 1 ? 's' : ''} remaining
              </span>
              {completedCount > 0 && (
                <button
                  onClick={clearCompleted}
                  className="text-sm text-red-400 hover:text-red-600 transition-colors font-medium"
                >
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          {todos.length === 0
            ? 'No tasks yet'
            : `${todos.length} total task${todos.length !== 1 ? 's' : ''}`}
        </p>
      </div>
    </main>
  );
}
