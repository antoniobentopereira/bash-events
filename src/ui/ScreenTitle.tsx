import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { announce } from "./Announcer";

/**
 * Each screen's browser title comes from its heading ("Wallet · Bash"; the Site's home is plain
 * "Bash"), and a screen change is announced by that heading's name, the way a page load would be
 * heard (audit B5). Rendered once, inside the router.
 */
export function ScreenTitle() {
  const { pathname } = useLocation();
  const firstScreen = useRef(true);

  useEffect(() => {
    // The Platform's code arrives on first entry (audit 4c N9): until its heading is there, look again briefly.
    let tries = 0;
    let timer = 0;
    const apply = () => {
      // A heading can name its screen more briefly than it reads (`data-screen-title`, the Founding memo's cover).
      const heading = document.querySelector("h1");
      const name = (heading?.dataset.screenTitle ?? heading?.textContent)?.trim();
      if (!name && pathname !== "/" && tries++ < 40) {
        timer = window.setTimeout(apply, 50);
        return;
      }
      document.title = pathname === "/" || !name ? "Bash" : `${name} · Bash`;
      // The first screen is announced by the page load itself.
      if (firstScreen.current) {
        firstScreen.current = false;
        return;
      }
      announce(pathname === "/" || !name ? "Bash" : name);
    };
    apply();
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
