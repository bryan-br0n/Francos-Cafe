import { useState, useMemo } from "react";
import Encabezado from "./components/Encabezado";
import TarjetaPlatillo from "./components/TarjetaPlatillo";
import UbicacionContacto from "./components/UbicacionContacto";
import PiePagina from "./components/PiePagina";
import { categoriasMenu, platillosMenu } from "./data/menuData";

export default function App() {
  const [categoriaActiva, setCategoriaActiva] = useState("Mas Populares");
  const [busqueda, setBusqueda] = useState("");

  const platillosFiltrados = useMemo(() => {
  return platillosMenu.filter((platillo) => {
    if (!platillo.disponible) return false;

    const coincideCategoria =
      categoriaActiva === "Mas Populares"
        ? Boolean(platillo.popular)
        : platillo.categoria === categoriaActiva;

    const coincideBusqueda =
      !busqueda.trim() ||
      platillo.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      platillo.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    return coincideCategoria && coincideBusqueda;
  });
}, [categoriaActiva, busqueda]);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <Encabezado />

      <main className="max-w-5xl w-full mx-auto px-4 py-10 flex-1">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-800 font-semibold">
              Carta del Día
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Nuestro Menú
            </h2>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="buscar-platillo" className="sr-only">
              Buscar platillo
            </label>
            <input
              id="buscar-platillo"
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar platillo o ingrediente..."
              className="w-full bg-white border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-700/30 focus:border-amber-700 transition"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8">
          {categoriasMenu.map((categoria) => {
            const activa = categoria === categoriaActiva;
            return (
              <button
                key={categoria}
                type="button"
                onClick={() => setCategoriaActiva(categoria)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                  activa
                    ? "bg-stone-900 text-amber-200 shadow-xs"
                    : "bg-white text-stone-700 border border-stone-200 hover:border-stone-400"
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        {platillosFiltrados.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
            <p className="text-stone-700 font-medium">
              No encontramos platillos con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoriaActiva("Mas Populares");
                setBusqueda("");
              }}
              className="mt-4 text-sm font-semibold text-amber-800 hover:underline cursor-pointer"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <section
            aria-label="Lista de platillos"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {platillosFiltrados.map((platillo) => (
              <TarjetaPlatillo key={platillo.id} platillo={platillo} />
            ))}
          </section>
        )}

        <UbicacionContacto />
      </main>

      <PiePagina />
    </div>
  );
}