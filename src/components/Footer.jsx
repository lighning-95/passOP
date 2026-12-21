const Footer = () => {
  return (
    <footer className="sm:fixed  sm:bottom-2 qleft-0 w-full z-50 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-2 sm:px-6 sm:py-3 shadow-lg">
          <div className="flex items-center flex-wrap justify-between gap-2">
            {/* Logo */}
            <a
              href="/"
              className="text-base sm:text-xl font-extrabold tracking-tight shrink-0"
            >
              <span className="text-white">pass</span>
              <span className="text-emerald-400">OP/</span>
            </a>

            {/* Credit */}
            <p className="text-[10px] sm:text-xs md:text-sm text-zinc-400 flex flex-wrap items-center gap-1 whitespace-nowrap">
              Made with
              <span className="text-red-500">♥</span>
              <span className="text-zinc-400"> by </span>
              <span className="text-emerald-400 font-semibold">Lighning</span>
            </p>
          </div>

          <div className="h-px bg-emerald-500/20 my-1.5" />

          <p className="text-center text-[9px] sm:text-[10px] text-zinc-500">
            © {new Date().getFullYear()} PassOP. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
