import { useEffect, useState } from "react";

// Works both at the root (/) and under a GitHub Pages subpath (/on-task-otter/).
const NAVIGATE_EVENT = "ontaskotter:navigate";

const currentPath = () => {
  const hash = window.location.hash.replace(/^#/, "");
  if (hash === "/about" || hash === "/privacy") return hash;
  const pathname = window.location.pathname || "/";
  if (pathname.endsWith("/about")) return "/about";
  if (pathname.endsWith("/privacy")) return "/privacy";
  return "/";
};

export const useRoute = () => {
  const [route, setRoute] = useState(currentPath);

  useEffect(() => {
    const followAddress = () => setRoute(currentPath());

    window.addEventListener("popstate", followAddress);
    window.addEventListener("hashchange", followAddress);
    window.addEventListener(NAVIGATE_EVENT, followAddress);
    return () => {
      window.removeEventListener("popstate", followAddress);
      window.removeEventListener("hashchange", followAddress);
      window.removeEventListener(NAVIGATE_EVENT, followAddress);
    };
  }, []);

  return route;
};

export const navigate = (to) => {
  if (currentPath() === to) return;
  if (to === "/") {
    window.history.pushState(null, "", window.location.pathname);
  } else {
    window.location.hash = to;
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  window.scrollTo(0, 0);
};
