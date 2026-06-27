import {
  Home,
  Activity,
  HeartPulse,
  Calendar,
  Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";

export default function Navigation() {
  const linkClass = ({ isActive }: any) =>
    isActive
      ? "text-pink-500"
      : "text-gray-400";

  return (
    <nav className="
      fixed
      bottom-4
      left-1/2
      z-50
      flex
      w-[95%]
      max-w-md
      -translate-x-1/2
      justify-around
      rounded-3xl
      bg-white/90
      p-4
      shadow-xl
      backdrop-blur
    ">
      <NavLink
        className={linkClass}
        to="/"
      >
        <Home />
      </NavLink>

      <NavLink
        className={linkClass}
        to="/diseases"
      >
        <HeartPulse />
      </NavLink>

      <NavLink
        className={linkClass}
        to="/symptoms"
      >
        <Activity />
      </NavLink>

      <NavLink
        className={linkClass}
        to="/visits"
      >
        <Calendar />
      </NavLink>

      <NavLink
        className={linkClass}
        to="/settings"
      >
        <Settings />
      </NavLink>
    </nav>
  );
}