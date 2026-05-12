export default function Sidebar({ setPage }) {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-8">
        🚗 Concesionaria
      </h1>

      <div className="flex flex-col gap-3">
        <button
          onClick={() => setPage("dashboard")}
          className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl text-left"
        >
          Dashboard
        </button>

        <button
          onClick={() => setPage("autos")}
          className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl text-left"
        >
          Autos
        </button>

        <button
          onClick={() => setPage("ventas")}
          className="bg-slate-800 hover:bg-slate-700 p-3 rounded-xl text-left"
        >
          Ventas
        </button>
      </div>
    </div>
  )
}