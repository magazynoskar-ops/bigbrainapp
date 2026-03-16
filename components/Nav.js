"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        BigBrain App
      </Link>
      <nav className="menu">
        <Link href="/quizy">Quizy</Link>
        <Link href="/materialy-powtorzeniowe">Materiały powtórzeniowe</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
