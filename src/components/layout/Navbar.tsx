import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-6 border-b border-white/10">

      {/* LOGO */}
      <Link to="/" className="text-pink font-bold tracking-wide">
        Frontend Portfolio
      </Link>

      {/* NAV */}
      <div className="flex gap-6 text-sm relative">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `relative pb-1 transition ${
                isActive ? "text-pink" : "text-white/70"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {item.label}

                {/* UNDERLINE ANIMADO */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute left-0 bottom-0 h-[2px] w-full bg-pink rounded"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

    </nav>
  );
}

export default Navbar;