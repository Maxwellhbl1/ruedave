export default function Login() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl">
        <a href="/" className="text-sm text-gray-300 hover:text-white">
          ← Volver al inicio
        </a>

        <h1 className="mt-4 text-2xl font-bold">Iniciar sesión</h1>
        <p className="mt-2 text-gray-300">
          Ingresa tus credenciales para continuar
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <button
            type="button"
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-500 transition"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-300">
          ¿No tienes cuenta?{" "}
          <a href="/register" className="text-green-400 font-semibold hover:text-green-300">
            Regístrate
          </a>
        </p>
      </div>
    </main>
  );
}
