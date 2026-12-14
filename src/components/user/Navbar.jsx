// // "use client";
// // import React from "react";
// // import UserNavbar from "./UserNavbar";
// // import AdminNavbar from "../admin/AdminNavbar/AdminNavbar";
// // import { usePathname } from "next/navigation";

// // const Navbar = () => {
// //   const pathname = usePathname();
// //   //getting the user from the path and conditionlay rendering the navbar for users and admin
// //   const getUserRole = () => {
// //     return pathname.startsWith("/admin");
// //   };
// //   const role = getUserRole();
// //   return <>{role === false && <UserNavbar /> }</>;
// //   // return <UserNavbar />;
// // };

// // export default Navbar;

// "use client";
// import React, { useEffect, useState } from "react";
// import { Menu, X } from "lucide-react";

// const NAV_LINKS = [
//   { label: "Home", href: "#home" },
//   { label: "About", href: "#about" },
//   { label: "Courses", href: "#courses" },
//   { label: "Testimonials", href: "#testimonials" },
//   { label: "Contact", href: "#contact" },
// ];

// const Navbar = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 16);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//       <header
//         className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ",${
//           scrolled
//             ? "border-b border-border/70 bg-background/85 backdrop-blur-xl shadow-soft"
//             : "border-b border-transparent bg-transparent"}
//         `}
//       >
//         <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:h-20 sm:px-8 m-3">
//           <a
//             href="#home"
//             className="flex min-w-0 items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
//             aria-label="Stylus home"
//           >
//             {/* <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-gradient text-sm font-extrabold text-primary-foreground">
//                 S
//               </span> */}
//             <span className="truncate text-lg font-extrabold tracking-tight h-28 w-28 ">
//               <img src="/logo.png" alt="stylus_logo" />
//             </span>

//           </a>

//           <nav aria-label="Main" className="ml-auto hidden lg:block">
//             <ul className="flex items-center gap-1">
//               {NAV_LINKS.map((link) => (
//                 <li key={link.label}>
//                   <a
//                     href={link.href}
//                     className="rounded-full px-4 py-2 text-sm font font-normal text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
//                   >
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           <div className="ml-auto flex items-center gap-2 lg:ml-4">
//             <button
//               asChild
//               size="lg"
//               className="hidden rounded-full sm:inline-flex text-muted-foreground text-sm"
//             >
//               <a href="#demo">Book Demo</a>
//             </button>
//             <button
//               // type="button"
//               onClick={() => setOpen((v) => !v)}
//               aria-expanded={open}
//               aria-controls="mobile-nav"
//               aria-label={open ? "Close menu" : "Open menu"}
//               className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:hidden"
//             >
//               {open ? <X className="size-5" /> : <Menu className="size-5" />}
//             </button>
//           </div>
//         </div>

//         {open ? (
//           <nav
//             id="mobile-nav"
//             aria-label="Mobile"
//             className="border-t border-border bg-background/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden"
//           >
//             <ul className="flex flex-col">
//               {NAV_LINKS.map((link) => (
//                 <li key={link.label}>
//                   <a
//                     href={link.href}
//                     onClick={() => setOpen(false)}
//                     className="block rounded-xl px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
//                   >
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//             <button asChild size="lg" className="mt-3 w-full rounded-full">
//               <a href="#demo" onClick={() => setOpen(false)}>
//                 Book Demo
//               </a>
//             </button>
//           </nav>
//         ) : null}
//              {/* <div className="grid grid-cols-6 items-center">
//             <div className="flex justify-center items-center">About Us</div>
//             <div className="flex justify-center items-center">Home</div>
//             <div className="flex justify-center items-center">Courses</div>
//             <div className="flex justify-center items-center">Testimonials</div>
//             <div className="flex justify-center items-center">Contact</div>
//             <div className="flex justify-center items-center">
//                 <div className="border border-[#25D366] rounded-xl flex justify-center items-center text-white font-medium bg-[#25D366] py-1 w-full">
//                     Chat
//                 </div>
//             </div>
//         </div> */}
//       </header>
//   );
// };

// export default Navbar;

"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/buttons";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Courses", hash: "courses" },
  { label: "Testimonials", hash: "testimonials" },
  { label: "Contact", hash: "contact" },
];

/**
 * Scrolls to the section when it exists on the current page.
 */
function useSectionScroll() {
  return (event, hash) => {
    const target = document.getElementById(hash);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(null, "", `#${hash}`);
  };
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const onSectionClick = useSectionScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on outside tap/click or Escape. Listeners exist only while open.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event) => {
      const target = event.target;
      if (menuRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      setOpen(false);
    };

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
        open
          ? // Mobile menu open: solid header regardless of scroll, applied instantly
            // (no fade) so the bar never shows the hero through it.
            "border-b border-border/70 bg-background shadow-soft transition-none"
          : scrolled
            ? "border-b border-border/70 bg-background/85 backdrop-blur-xl shadow-soft"
            : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-5 sm:h-20 sm:px-8">
        {/* Logo */}
        <span className="truncate text-lg font-extrabold tracking-tight h-28 w-28 ">
          <img src="/logo.png" alt="stylus_logo" />
        </span>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={`/#${link.hash}`}
                  onClick={(e) => onSectionClick(e, link.hash)}
                  className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Button + Mobile Menu */}
        <div className="ml-auto flex items-center gap-2 lg:ml-4">
          <Button
            asChild
            size="lg"
            className="hidden rounded-full sm:inline-flex"
          >
            <a href="/#contact" onClick={(e) => onSectionClick(e, "contact")}>
              Book Demo
            </a>
          </Button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-background/70 text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open ? (
        <nav
          ref={menuRef}
          id="mobile-nav"
          aria-label="Mobile"
          className="relative border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={`/#${link.hash}`}
                  onClick={(e) => {
                    setOpen(false);
                    onSectionClick(e, link.hash);
                  }}
                  className="block rounded-xl px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button asChild size="lg" className="mt-3 w-full rounded-full">
            <a
              href="/#contact"
              onClick={(e) => {
                setOpen(false);
                onSectionClick(e, "contact");
              }}
            >
              Book Demo
            </a>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
