import React, { useState, useEffect, useMemo } from "react";
import AsosiyNavbar from "./AsosiyNavbar";

function About() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTodos() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");

        if (!res.ok) throw new Error("API da muammo bor");

        const data = await res.json();
        setTodos(data.slice(0, 20)); // faqat birinchi 20 ta
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    }

    fetchTodos();
  }, []);

  // ✅ useMemo bilan todos card larini cache qilish
  const todosCards = useMemo(() => {
    return todos.map((todo) => (
      <div
        key={todo.id}
        className={`
          p-6 rounded-2xl shadow-xl
          backdrop-blur-lg bg-gray-400/10
          border border-blue-300/20
          hover:scale-105 hover:shadow-blue-400/30
          transition transform
          space-y-3
        `}
      >
        <h2 className="text-xl font-bold text-white">{todo.title}</h2>
        <p
          className={`text-sm font-semibold ${
            todo.completed ? "text-green-300" : "text-red-300"
          }`}
        >
          {todo.completed ? "Completed ✅" : "Pending ❌"}
        </p>
        <p className="text-xs text-gray-300">User ID: {todo.userId}</p>
      </div>
    ));
  }, [todos]); // faqat todos o‘zgarganda qayta hisoblanadi

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <AsosiyNavbar />

      {/* Page Header */}
      <div className="text-center py-10">
        <h1 className="text-5xl font-bold text-blue-300 mb-2">Todos List</h1>
        <p className="text-gray-300 max-w-xl mx-auto">
          Fetching todos from API. Completed todos are green, pending are red.
        </p>
      </div>

      {/* Todos Grid */}
      <div className="p-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {todosCards}
      </div>
    </div>
  );
}

export default About;
