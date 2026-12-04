import Encabezado from './components/Encabezado';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Encabezado />
      <main className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-stone-600">
          Aquí construiremos el menú interactivo paso a paso.
        </p>
      </main>
    </div>
  );
}