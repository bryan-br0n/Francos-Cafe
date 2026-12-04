import { restauranteInfo } from '../data/restauranteData';

function estaAbiertoAhora(abreHora, cierraHora) {
  const horaActual = new Date().getHours();
  return horaActual >= abreHora && horaActual < cierraHora;
}

export default function Encabezado() {
  const abierto = estaAbiertoAhora(
    restauranteInfo.horario.abreHora,
    restauranteInfo.horario.cierraHora
  );

  return (
    <header className="bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {restauranteInfo.nombre}
          </h1>
          <p className="text-stone-300 text-sm mt-1">
            {restauranteInfo.eslogan}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
              abierto
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : "bg-rose-500/20 text-rose-300 border border-rose-500/40"
            }`}
          >
            {abierto ? "Abierto ahora" : "Cerrado por hoy"}
          </span>
        </div>
      </div>
    </header>
  );
}