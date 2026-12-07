import { restauranteInfo } from "../data/restauranteData";

function formatearHora(hora24) {
  const periodo = hora24 >= 12 ? "PM" : "AM";
  const hora12 = hora24 % 12 === 0 ? 12 : hora24 % 12;
  return `${hora12}:00 ${periodo}`;
}

export default function UbicacionContacto() {
  const { nombre, direccion, telefono, horario } = restauranteInfo;
  const horarioTexto = `${formatearHora(horario.abreHora)} – ${formatearHora(
    horario.cierraHora
  )}`;
  const enlaceMapa =
  googleMapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${nombre} ${direccion}`
  )}`;

  return (
    <section
      aria-labelledby="titulo-visitanos"
      className="mt-14 bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-800 font-semibold">
            Visítanos
          </p>
          <h2
            id="titulo-visitanos"
            className="text-2xl font-bold text-stone-900"
          >
            Ubicación y Horario
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed max-w-xl">
            Consulta nuestro menú en línea y visítanos en el local para disfrutar
            de la experiencia completa.
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-stone-50 border border-stone-200/70 rounded-xl p-4">
              <dt className="text-xs uppercase tracking-wider text-stone-400 font-medium">
                Dirección
              </dt>
              <dd className="text-sm font-medium text-stone-800 mt-1">
                {direccion}
              </dd>
            </div>

            <div className="bg-stone-50 border border-stone-200/70 rounded-xl p-4">
              <dt className="text-xs uppercase tracking-wider text-stone-400 font-medium">
                Horario de atención
              </dt>
              <dd className="text-sm font-medium text-stone-800 mt-1">
                {horarioTexto}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={enlaceMapa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-stone-900 hover:bg-stone-800 text-amber-200 text-sm font-medium px-5 py-2.5 rounded-xl transition"
            >
              Ver en Google Maps
            </a>

            <a
              href={`tel:${telefono}`}
              className="inline-flex items-center justify-center bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 text-sm font-medium px-5 py-2.5 rounded-xl transition"
            >
              Llamar al local
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-stone-900 text-stone-100 rounded-2xl p-6 space-y-3">
          <span className="inline-block text-xs uppercase tracking-widest text-amber-300 font-semibold">
            Información al visitante
          </span>
          <h3 className="text-lg font-semibold">
            Menú informativo en línea
          </h3>
          <p className="text-sm text-stone-300 leading-relaxed">
            Este sitio presenta nuestra carta, precios de referencia y
            disponibilidad diaria. Si tienes consultas previas a tu visita,
            puedes comunicarte directamente por teléfono.
          </p>
        </div>
      </div>
    </section>
  );
}