export default function Home() {
  return (
    <main className="min-h-screen p-10 font-sans">
      <h1 className="text-4xl font-bold">
        RuedaVe – Alquiler de Vehículos en Caracas, Venezuela
      </h1>

      <p className="mt-4 text-lg">
        Alquila el vehículo ideal por días con dueños verificados.  
        Reserva fácil, rápido y seguro desde cualquier lugar.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">¿Cómo funciona?</h2>
        <ol className="mt-4 list-decimal list-inside space-y-2">
          <li>Busca un vehículo disponible en Caracas</li>
          <li>Selecciona fechas y solicita la reserva</li>
          <li>Coordina la entrega directamente con el dueño</li>
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Publica tu vehículo</h2>
        <p className="mt-2">
          Gana dinero alquilando tu carro de forma segura y sencilla.
        </p>

        <button className="mt-4 rounded bg-black px-6 py-3 text-white">
          Publicar mi vehículo
        </button>
      </section>

      <footer className="mt-16 text-sm text-gray-500">
        © {new Date().getFullYear()} RuedaVe
      </footer>
    </main>
  );
}
