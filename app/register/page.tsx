import Link from "next/link";

export default function Register() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-black via-slate-950 to-slate-900">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-xl p-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
        >
          ← Volver al inicio
        </Link>

        <h1 className="mt-4 text-3xl font-extrabold text-white">Crear cuenta</h1>
        <p className="mt-2 text-white/70">Regístrate para comenzar en RuedaVe</p>

        <form className="mt-8 space-y-4">
          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/25"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/25"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white/80 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-white/25"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 transition"
          >
            Registrarse
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/70">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-green-400 hover:text-green-300 font-medium">
            Inicia sesión
          </Link>
        </p>
      </div>
    </main>
  );
}
