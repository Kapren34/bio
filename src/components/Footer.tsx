export function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="pt-2 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2024 BİOZİ. Tüm hakları saklıdır.</p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-300">
              Gizlilik Politikası
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              Kullanım Şartları
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300">
              İletişim
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
