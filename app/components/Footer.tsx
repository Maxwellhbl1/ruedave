import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            🚗 RuedaVe
          </div>
          <p className="mt-4 text-sm text-gray-400">
            La plataforma líder de alquiler de vehículos entre particulares en Venezuela.
          </p>
          <div className="flex gap-4 mt-6 text-gray-400">
            <span>🌐</span>
            <span>📘</span>
            <span>🐦</span>
          </div>
        </div>

        {/* Explorar */}
        <div>
          <h4 className="text-white font-semibold mb-4">Explorar</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#">Buscar vehículos</Link></li>
            <li><Link href="#">Cómo funciona</Link></li>
            <li><Link href="#">Convertirse en anfitrión</Link></li>
            <li><Link href="#">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#">Términos de uso</Link></li>
            <li><Link href="#">Política de privacidad</Link></li>
            <li><Link href="#">Política de cancelación</Link></li>
            <li><Link href="#">Seguro</Link></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contacto</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>📍 Caracas, Venezuela</li>
            <li>📞 +58 412 123 4567</li>
            <li>✉️ hola@ruedave.com</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-12 py-6 text-center text-sm text-gray-500">
        © 2024 RuedaVe. Todos los derechos reservados.
      </div>
    </footer>
  );
}
