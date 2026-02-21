
export default function Sidebar({ dark, setDark }) {

    return (

<aside className="w-64 bg-white dark:bg-slate-800 p-6">
          <h2 className="text-xl font-bold mb-6">NovaPanel</h2>

          <nav className="space-y-3">
            <button className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">📊 Dashboard</button>
            <button className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">👥 Usuarios</button>
            <button className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">📦 Productos</button>
            <button className="block w-full text-left p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">⚙️ Configuración</button>
          </nav>

          <button
            onClick={() => setDark(!dark)}
            className="mt-6 bg-black text-white w-full py-2 rounded-lg"
          >
            {dark ? "Modo Claro" : "Modo Oscuro"}
          </button>
        </aside>
    );
    
}

