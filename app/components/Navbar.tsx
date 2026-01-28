type NavbarProps = {
  variant?: "transparent" | "dark";
};

export default function Navbar({ variant = "dark" }: NavbarProps) {
  const isTransparent = variant === "transparent";

  return (
    <nav
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "px-6 py-4",
        isTransparent
          ? "bg-white/20 backdrop-blur-md border-b border-white/20 text-white"
          : "bg-gray-950 border-b border-gray-800 text-white",
      ].join(" ")}
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">🚗</span>
          <span>RuedaVe</span>
        </a>

        <div className="flex items-center gap-4">
          <a
            href="/login"
            className={
              isTransparent
                ? "text-sm text-white/90 hover:text-white"
                : "text-sm text-gray-300 hover:text-white"
            }
          >
            Iniciar sesión
          </a>

          <a
            href="/register"
            className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-500 transition"
          >
            Registrarse
          </a>
        </div>
      </div>
    </nav>
  );
}
