import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonProps = {
  children: ReactNode;
  to?: string;       // para rutas internas
  href?: string;     // para anchors o externos
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "px-5 py-2 rounded-xl font-medium transition";

  const variants = {
    primary: "bg-pink text-black hover:opacity-90",
    secondary: "border border-white/20 text-white hover:bg-white/5",
  };

  const styles = `${base} ${variants[variant]} ${className}`;

  // navegación interna (React Router)
  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    );
  }

  // anchor o externo
  return (
    <a href={href} className={styles} onClick={onClick}>
      {children}
    </a>
  );
}