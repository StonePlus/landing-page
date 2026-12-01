"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import {
  dmSans,
  roboto,
  epilogue,
  poppins,
  inter,
  plusJakartaSans,
} from "./fonts";

import "swiper/css";
import "swiper/css/effect-fade";
import "jarallax/dist/jarallax.min.css";
import "photoswipe/dist/photoswipe.css";
import "tippy.js/dist/tippy.css";
import "../public/assets/css/styles.css";

import { parallaxMouseMovement, parallaxScroll } from "@/utlis/parallax";
import { init_wow } from "@/utlis/initWowjs";
import { headerChangeOnScroll } from "@/utlis/changeHeaderOnScroll";

export default function RootLayout({ children }) {
  const path = usePathname();

  useEffect(() => {
    init_wow();
    parallaxMouseMovement();
    var mainNav = document.querySelector(".main-nav");
    if (mainNav?.classList.contains("transparent")) {
      mainNav.classList.add("js-transparent");
    } else if (!mainNav?.classList?.contains("dark")) {
      mainNav?.classList.add("js-no-transparent-white");
    }

    window.addEventListener("scroll", headerChangeOnScroll);
    parallaxScroll();
    return () => {
      window.removeEventListener("scroll", headerChangeOnScroll);
    };
  }, [path]);
  useEffect(() => {
    if (typeof window !== "undefined") {
      // Import the script only on the client side
      import("bootstrap/dist/js/bootstrap.esm").then(() => {
        // Module is imported, you can access any exported functionality if
      });
    }
  }, []);

  return (
    <html
      lang="pt-br"
      className={`no-mobile no-touch ${dmSans.variable} ${roboto.variable} ${epilogue.variable} ${poppins.variable} ${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body className="appear-animate body">{children}</body>
    </html>
  );
}
