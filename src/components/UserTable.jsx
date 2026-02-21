export default function UserTable({
  users,
  search,
  filteredUsers,
  setUsers,
  setSearch,
}) {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl">
      <div className="flex justify-between mb-4">
        <h3 className="font-bold">Usuarios</h3>
        <input
          placeholder="Buscar..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-2 border rounded-lg text-black"
        />
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b">
            <th className="py-2">Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((u) => (
            <tr key={u.id} className="border-b">
              <td className="py-2">{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button
                  onClick={() => setUsers(users.filter((x) => x.id !== u.id))}
                  className="text-red-500"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
