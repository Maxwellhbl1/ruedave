import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar variant="transparent" />

      <main className="min-h-screen bg-gray-950 text-white pt-24">
        <section className="relative">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2200&q=80)",
            }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/65" />

          {/* CONTENIDO */}
          <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Alquila el carro <br />
                perfecto <span className="text-orange-400">en Caracas</span>
              </h1>
              <p className="mt-6 max-w-3xl mx-auto text-base md:text-lg text-gray-200">
                Conectamos propietarios con personas que necesitan un vehículo.
                Fácil, seguro y al mejor precio.
              </p>
            </div>
       
            {/* Search bar */}
            <div className="mt-10 mx-auto max-w-4xl rounded-2xl bg-white p-4 md:p-5 shadow-2xl text-gray-900">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-4">
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    Ubicación
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <span>📍</span>
                    <input
                      className="w-full bg-transparent outline-none"
                      defaultValue="Las Mercedes"
                      placeholder="Ej: Altamira"
                    />
                  </div>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    Desde
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <span>📅</span>
                    <input className="w-full bg-transparent outline-none" type="date" />
                  </div>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-xs font-semibold text-gray-600 mb-2">
                    Hasta
                  </label>
                  <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                    <span>📅</span>
                    <input className="w-full bg-transparent outline-none" type="date" />
                  </div>
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button className="w-full rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-3 flex items-center justify-center gap-2">
                    🔎 Buscar
                  </button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 text-center text-white">
              <div>
                <div className="text-3xl md:text-4xl font-extrabold">500+</div>
                <div className="text-sm text-gray-200">Vehículos</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-extrabold">2,000+</div>
                <div className="text-sm text-gray-200">Clientes felices</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-extrabold">4.9</div>
                <div className="text-sm text-gray-200">Calificación</div>
              </div>
            </div>
          </div>
        </section>
       {/* VEHÍCULOS DESTACADOS */}
<section className="bg-white text-gray-900 py-16">
  <div className="mx-auto max-w-6xl px-6">
    <h2 className="text-4xl font-extrabold text-center">Vehículos destacados</h2>
    <p className="mt-3 text-center text-gray-500">
      Explora nuestra selección de vehículos verificados disponibles en Caracas
    </p>

    {/* Tabs (solo visual por ahora) */}
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <button className="px-5 py-2 rounded-full bg-emerald-700 text-white font-medium">
        Todos <span className="opacity-80 ml-2">436</span>
      </button>
      <button className="px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700">
        Sedán <span className="text-gray-400 ml-2">124</span>
      </button>
      <button className="px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700">
        SUV <span className="text-gray-400 ml-2">89</span>
      </button>
      <button className="px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700">
        Compacto <span className="text-gray-400 ml-2">156</span>
      </button>
      <button className="px-5 py-2 rounded-full border border-gray-200 bg-white text-gray-700">
        Camioneta <span className="text-gray-400 ml-2">67</span>
      </button>
    </div>

    {/* Grid: 9 cards => 3 renglones en desktop */}
    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        // TOYOTA (3)
        {
          name: "Toyota Corolla 2022",
          price: "$45/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "Toyota 4Runner 2021",
          price: "$70/día",
          meta: "Caracas • 7 asientos • Automático",
          img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "Toyota RAV4 2023",
          price: "$60/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1400&q=80",
        },

        // MERCEDES (3)
        {
          name: "Mercedes-Benz C 300",
          price: "$95/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "Mercedes-AMG 2022",
          price: "$120/día",
          meta: "Caracas • 4 asientos • Automático",
          img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "Mercedes-Benz E-Class",
          price: "$110/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
        },

        // BMW (3)
        {
          name: "BMW Serie 3",
          price: "$105/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "BMW Coupe",
          price: "$115/día",
          meta: "Caracas • 4 asientos • Automático",
          img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=80",
        },
        {
          name: "BMW SUV",
          price: "$130/día",
          meta: "Caracas • 5 asientos • Automático",
          img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1400&q=80",
        },
      ].map((car) => (
        <div
          key={car.name}
          className="rounded-3xl overflow-hidden bg-gray-50 shadow-sm border border-gray-100"
        >
          <div className="relative">
            <img
              src={car.img}
              alt={car.name}
              className="h-64 w-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <button className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/90 grid place-items-center">
              ♡
            </button>
            <span className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-xl font-semibold">
              {car.price}
            </span>
          </div>

          <div className="p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold">{car.name}</h3>
              <span className="text-amber-500 font-semibold shrink-0">★ 4.8</span>
            </div>
            <p className="mt-2 text-sm text-gray-500">{car.meta}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
{/* ¿POR QUÉ ELEGIR RUEDAVE? (MODO OSCURO) */}
<section className="py-16 bg-linear-to-b from-[#050B18] via-[#071226] to-[#050B18] text-white">
  <div className="mx-auto max-w-6xl px-6">
    <h2 className="text-4xl md:text-5xl font-extrabold text-center">
      ¿Por qué elegir RuedaVe?
    </h2>
    <p className="mt-3 text-center text-white/70">
      La forma más fácil y segura de alquilar un vehículo en Venezuela
    </p>

    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        {
          title: "100% Seguro",
          desc: "Todos los vehículos están verificados y cuentan con seguro incluido.",
          icon: "🛡️",
        },
        {
          title: "Reserva fácil",
          desc: "Reserva en minutos desde tu teléfono. Sin papeleos.",
          icon: "📱",
        },
        {
          title: "Propietarios verificados",
          desc: "Anfitriones evaluados con calificaciones reales.",
          icon: "⭐",
        },
        {
          title: "Cancelación flexible",
          desc: "Cancela gratis hasta 24 horas antes de tu reserva.",
          icon: "✅",
        },
      ].map((f) => (
        <div
          key={f.title}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur"
        >
          <div className="mx-auto h-14 w-14 rounded-2xl bg-green-600/90 grid place-items-center text-2xl">
            {f.icon}
          </div>
          <h3 className="mt-5 text-center text-lg font-bold">{f.title}</h3>
          <p className="mt-2 text-center text-sm text-white/70">{f.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>
{/* CTA ANFITRIÓN (GANA DINERO) */}
<section className="py-24 bg-linear-to-br from-emerald-800 via-emerald-700 to-emerald-600 text-white">
  <div className="mx-auto max-w-6xl px-6">
    {/* Tag */}
    <div className="flex justify-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm text-white/90 ring-1 ring-white/20">
        🚗 ¿Tienes un vehículo?
      </span>
    </div>

    {/* Título */}
    <h2 className="mt-7 text-center text-4xl md:text-5xl font-extrabold leading-tight">
      Gana dinero compartiendo <br className="hidden md:block" /> tu vehículo
    </h2>

    {/* Subtítulo */}
    <p className="mt-5 text-center text-white/90 max-w-3xl mx-auto text-base md:text-lg">
      Únete a cientos de propietarios que ya están generando ingresos extra alquilando
      su vehículo cuando no lo usan.
    </p>

    {/* Botones */}
    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="/register"
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-9 py-4 font-semibold shadow-lg hover:bg-orange-400 transition"
      >
        Comenzar ahora <span aria-hidden>→</span>
      </a>

      <a
        href="#como-funciona"
        className="inline-flex items-center justify-center rounded-2xl border border-white/35 bg-white/10 px-9 py-4 font-semibold text-white hover:bg-white/15 transition"
      >
        Ver cómo funciona
      </a>
    </div>

    {/* Línea */}
    <div className="mt-16 h-px w-full bg-white/25" />

    {/* Stats */}
    <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
      <div>
        <div className="text-4xl md:text-5xl font-extrabold">$800</div>
        <div className="mt-2 text-white/85 text-sm">Promedio mensual</div>
      </div>
      <div>
        <div className="text-4xl md:text-5xl font-extrabold">24h</div>
        <div className="mt-2 text-white/85 text-sm">Para aprobar</div>
      </div>
      <div>
        <div className="text-4xl md:text-5xl font-extrabold">0%</div>
        <div className="mt-2 text-white/85 text-sm">Comisión inicial</div>
      </div>
    </div>
  </div>
</section>
     <Footer />
      </main>
    </>
  );
}
