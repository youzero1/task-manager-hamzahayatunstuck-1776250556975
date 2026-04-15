'use client';

import { useState, useEffect } from 'react';
import { Todo, FilterType } from '@/types';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import TodoFilter from '@/components/TodoFilter';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('todos');
      if (stored) {
        const parsed = JSON.parse(stored) as Todo[];
        setTodos(parsed);
      }
    } catch {
      // ignore parse errors
    }
    setMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, mounted]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-xl px-4 py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-gray-900">
          <span className="text-blue-500">✓</span> Todo App
        </h1>
        <p className="text-sm text-gray-500">Stay organized. Get things done.</p>
      </div>

      {/* Input */}
      <div className="mb-6">
        <TodoInput onAdd={addTodo} />
      </div>

      {/* Filter */}
      {todos.length > 0 && (
        <div className="mb-4">
          <TodoFilter filter={filter} onFilterChange={setFilter} counts={counts} />
        </div>
      )}

      {/* Todo List */}
      {filteredTodos.length > 0 ? (
        <ul className="mb-6 space-y-2">
          {filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))}
        </ul>
      ) : (
        <div className="mb-6 rounded-lg border border-dashed border-gray-300 px-6 py-12 text-center">
          <div className="mb-2 text-4xl">
            {filter === 'all' ? '📝' : filter === 'active' ? '🎯' : '🎉'}
          </div>
          <p className="text-sm text-gray-500">
            {filter === 'all'
              ? 'No todos yet. Add one above!'
              : filter === 'active'
              ? 'No active todos. Great job!'
              : 'No completed todos yet.'}
          </p>
        </div>
      )}

      {/* Clear Completed */}
      {counts.completed > 0 && (
        <div className="text-center">
          <button
            onClick={clearCompleted}
            className="text-xs text-gray-400 underline transition-colors duration-200 hover:text-red-500"
          >
            Clear {counts.completed} completed item{counts.completed !== 1 ? 's' : ''}
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="mt-12 text-center text-xs text-gray-400">
        <p>Double-click a todo to edit it</p>
      </div>
    </div>
  );
}
