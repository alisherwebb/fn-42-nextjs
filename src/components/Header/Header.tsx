import Link from "next/link";
import React from "react";

const navLinks = [
  {
    id: 1,
    href: "/about",
    title: "About",
  },
  {
    id: 2,
    href: "/contact",
    title: "Contact",
  },
];

const Header = () => {
  return (
    <header className="shadow-md py-6 ">
      <div className="container flex items-center justify-between">
        <Link className="text-xl font-medium" href={"/"}>
          FN42
        </Link>
        <nav>
          <ul className="flex items-center gap-10">
            {navLinks.map((l) => {
              return (
                <li key={l.id}>
                  <Link href={l.href}>{l.title}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
