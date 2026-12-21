import React from "react";
import Footer from "./Footer";


const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [{ link: "https://www.github.com/lighning-95/passOP", text: "About passOP/" }, { link: "https://www.github.com/lighning-95", text: "About Me" }];

  const navLinkClass =
    "px-4 py-2 rounded-full text-sm font-medium text-zinc-300 " +
    "transition-all duration-300 ease-out " +
    "hover:text-white hover:bg-emerald-400/10 hover:shadow-[0_0_18px_rgba(34,197,94,0.12)] " +
    "active:scale-95 active:bg-emerald-400/20";

  const githubButtonClass =
    "flex items-center justify-center gap-2.5 " +
    "bg-gradient-to-r from-green-950 to-green-800 " +
    "border border-emerald-400/20 text-white text-sm font-medium " +
    "px-5 py-2.5 rounded-full cursor-pointer " +
    "shadow-[0_4px_20px_rgba(22,163,74,0.15)] " +
    "transition-all duration-300 ease-out " +
    "hover:from-green-900 hover:to-green-700 " +
    "hover:border-emerald-400/50 hover:shadow-[0_0_25px_rgba(22,163,74,0.3)] " +
    "hover:-translate-y-0.5 " +
    "active:scale-95 active:translate-y-0";

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');

          * {
            font-family: "Geist", sans-serif;
          }

          .navbar-glass {
            background: rgba(0, 0, 0, 0.35);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.09);
            box-shadow:
              0 8px 32px rgba(0, 0, 0, 0.25),
              inset 0 1px 0 rgba(255, 255, 255, 0.06);
          }

          .logo-text {
            letter-spacing: -1.8px;
            transition: all 300ms ease;
          }

          .logo-text:hover {
            filter: drop-shadow(0 0 12px rgba(34, 197, 94, 0.4));
          }

          .mobile-menu {
            animation: menuEnter 250ms ease-out;
          }

          @keyframes menuEnter {
            from {
              opacity: 0;
              transform: translateY(-8px) scale(0.98);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
        `}
      </style>

      <nav className="relative z-50 mx-4 md:mx-8 lg:mx-16 xl:mx-32 mt-4">
        <div className="navbar-glass rounded-2xl px-5 md:px-7 py-3 flex items-center justify-between relative">
          {/* Logo */}
          <h1 className="logo-text lg:text-3xl sm:text-2xl text-xl font-extrabold tracking-tight">
            <span className="text-white">pass</span>
            <span className="text-emerald-400">OP</span>
            <span className="text-emerald-400">/</span>
          </h1>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center bg-white/4 border border-white/8 rounded-full p-1 gap-1 backdrop-blur-xl">
            {navItems.map((item, index) => (
              <a key={index} href={item.link} target="_blank" className={navLinkClass}>
                {item.text}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={() => window.open("https://www.github.com/lighning-95", "_blank")}
            className={`${githubButtonClass} hidden md:flex`}>
            GitHub
            <span className="size-7 rounded-full bg-white/15 border border-white/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
              <svg
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M.6 4.602h10m-4-4 4 4-4 4"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 size-9 rounded-xl bg-white/10 border border-white/15 hover:bg-emerald-400/10 hover:border-emerald-400/30 active:scale-90 transition-all duration-200"
          >
            <span
              className={`block w-5 h-0.5 rounded-full bg-emerald-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
            />

            <span
              className={`block w-5 h-0.5 rounded-full bg-white transition-all duration-200 ${menuOpen ? "opacity-0 scale-0" : ""
                }`}
            />

            <span
              className={`block w-5 h-0.5 rounded-full bg-emerald-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mobile-menu absolute mx-2.5 mt-3 w-[95vw] h-[86vh] navbar-glass rounded-2xl p-4 flex flex-col gap-2 md:hidden z-50">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-zinc-200 bg-black/15 border border-white/10 transition-all duration-200 hover:bg-emerald-400/10 hover:text-emerald-300 hover:border-emerald-400/20 active:scale-[0.97] active:bg-emerald-400/20"
            >
              {item.text}
            </a>
          ))}

          {/* Mobile GitHub Button */}
          <button
            onClick={() => window.open("https://www.github.com/lighning-95", "_blank")}
            className={`${githubButtonClass} mt-2 w-full`}>
            GitHub
            <span className="size-7 rounded-full bg-white/15 border border-white/20 flex items-center justify-center">
              <svg
                width="12"
                height="10"
                viewBox="0 0 12 10"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M.6 4.602h10m-4-4 4 4-4 4"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
          {/* Mobile footer */}
          <div className="absolute bottom-2 left-1 right-1">
            <Footer />
          </div>
        </div>
      )}


    </>
  );
};

export default Navbar;
