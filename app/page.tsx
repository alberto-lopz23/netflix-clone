"use client";

import Sidebar from "@/components/Sidebar";
import Metric from "@/components/Metric";
import UserTable from "@/components/UserTable";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 800 },
  { name: "Mar", sales: 600 },
  { name: "Apr", sales: 1200 },
  { name: "May", sales: 900 },
  { name: "Jun", sales: 1500 },
];

const initialUsers = [
  { id: 1, name: "Juan Pérez", email: "juan@mail.com", role: "Admin" },
  { id: 2, name: "Ana Gómez", email: "ana@mail.com", role: "User" },
  { id: 3, name: "Carlos Díaz", email: "carlos@mail.com", role: "User" },
];

export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [dark, setDark] = useState(false);
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="bg-white p-8 rounded-xl shadow-xl w-[350px]">
          <h1 className="text-2xl font-bold text-center mb-6">NovaPanel 🚀</h1>

          <input
            placeholder="Email"
            className="w-full mb-3 p-3 border rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 p-3 border rounded-lg"
          />

          <button
            onClick={() => setIsAuth(true)}
            className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90"
          >
            Entrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen flex bg-slate-100 dark:bg-slate-900 dark:text-white">
        {/* Sidebar */}
        <Sidebar dark={dark} setDark={setDark} />
        {/* Main */}
        <main className="flex-1 p-8">
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Metric title="Total Ingresos" value="$12,345" />
            <Metric title="Nuevos Usuarios" value="123" />
            <Metric title="Visitas" value="4,567" />
          </div>

          {/* Chart */}
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl mb-6">
            <h3 className="font-bold mb-4">Ingresos Mensuales</h3>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#3b82f6"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Users */}
          <UserTable
            users={users}
            search={search}
            filteredUsers={filteredUsers}
            setUsers={setUsers}
            setSearch={setSearch}
          />
        </main>
      </div>
    </div>
  );
}
