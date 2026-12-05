import { restauranteInfo } from "../data/restauranteData";

export default function PiePagina() {
  const anioActual = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div>
          <span className="font-semibold text-stone-100">
            {restauranteInfo.nombre}
          </span>{" "}
          <span className="text-stone-400">· {restauranteInfo.direccion}</span>
        </div>

        <p className="text-xs text-stone-400">
          © {anioActual} {restauranteInfo.nombre}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}