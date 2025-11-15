"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiHome,
  FiGrid,
  FiUser,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname(); // current route

  const links = [
    { href: "/", label: "Home", icon: <FiHome /> },
    { href: "/dashboard", label: "Dashboard", icon: <FiGrid /> },
    { href: "/about", label: "About", icon: <FiUser /> },
    { href: "/contact", label: "Contact", icon: <FiMail /> },
  ];

  return (
    <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="w-full flex justify-between items-center px-4 md:px-8 py-4">
        {/* Logo */}
        {/* <div className="text-2xl font-extrabold text-gray-800">Personal Info</div> */}

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-2 transition ${
                pathname === link.href
                  ? "text-blue-600 font-bold border-b-2 border-blue-600"
                  : "hover:text-blue-600"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-700 text-2xl"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden bg-white shadow-md flex flex-col gap-6 py-6 px-6 text-gray-700 font-medium animate-slideDown">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2 transition ${
                pathname === link.href
                  ? "text-blue-600 font-bold"
                  : "hover:text-blue-600"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
