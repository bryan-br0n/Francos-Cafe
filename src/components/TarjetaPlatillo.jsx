import { useState } from "react";

export default function TarjetaPlatillo({ platillo }) {
  const [errorImagen, setErrorImagen] = useState(false);

  return (
    <article className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
      <div className="relative h-48 w-full overflow-hidden bg-stone-100">
        {!errorImagen && platillo.imagen ? (
          <img
            src={platillo.imagen}
            alt={platillo.nombre}
            loading="lazy"
            onError={() => setErrorImagen(true)}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center bg-stone-200/70 text-stone-500 px-4 text-center">
            <span className="text-xs uppercase tracking-widest font-semibold">
              {platillo.categoria}
            </span>
            <span className="text-xs mt-1 text-stone-400">
              Foto próximamente
            </span>
          </div>
        )}

        {platillo.etiqueta && (
          <span className="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-xs text-amber-200 text-xs font-medium tracking-wide px-3 py-1 rounded-full">
            {platillo.etiqueta}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-semibold text-stone-900 leading-snug">
              {platillo.nombre}
            </h3>
            <span className="text-base font-bold text-amber-800 bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-lg shrink-0">
              ${platillo.precio.toFixed(2)}
            </span>
          </div>

          <p className="text-xs uppercase tracking-wider text-stone-400 mt-1">
            {platillo.categoria}
          </p>

          <p className="text-sm text-stone-600 mt-3 leading-relaxed">
            {platillo.descripcion}
          </p>
        </div>
      </div>
    </article>
  );
}