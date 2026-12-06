import { lazy, Suspense } from "react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout, ComingSoon, SITE_PAGES } from "./site/Site";
import { SiteHome } from "./site/Home";
import { HowItWorks } from "./site/HowItWorks";
import { Pricing } from "./site/Pricing";
import { OurStory } from "./site/OurStory";
import { ForAgents } from "./site/ForAgents";
import SignIn from "./signin/SignIn";
import { Announcer } from "./ui/Announcer";
import { ScreenTitle } from "./ui/ScreenTitle";

// The Platform is its own chunk: the Site loads without it (audit 4c N9).
const PlatformRoutes = lazy(() => import("./platform/PlatformRoutes"));

// Site pages built so far; the rest show the coming-soon page.
const BUILT_PAGES = new Set(["/", "/how-it-works", "/pricing", "/our-story", "/for-agents"]);

// Hash routes (#/...) so every screen has an address that works under a subpath like /bash/.
// Route changes render synchronously (no React transition), so the Platform can wrap them in a
// native View Transition.
export default function App() {
  return (
    <HashRouter useTransitions={false}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<SiteHome />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/for-agents" element={<ForAgents />} />
          {SITE_PAGES.filter((page) => !BUILT_PAGES.has(page.path)).map((page) => (
            <Route key={page.path} path={page.path} element={<ComingSoon title={page.label} />} />
          ))}
        </Route>
        <Route path="/sign-in" element={<SignIn />} />
        <Route
          path="/platform/*"
          element={
            <Suspense fallback={null}>
              <PlatformRoutes />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ScreenTitle />
      <Announcer />
    </HashRouter>
  );
}
