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
    const name = document.querySelector("h1")?.textContent?.trim();
    document.title = pathname === "/" || !name ? "Bash" : `${name} · Bash`;
    // The first screen is announced by the page load itself.
    if (firstScreen.current) {
      firstScreen.current = false;
      return;
    }
    announce(pathname === "/" || !name ? "Bash" : name);
  }, [pathname]);

  return null;
}
