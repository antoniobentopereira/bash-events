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
// The Founding memo (its words are about 60 kB) is its own chunk too, fetched when the page is opened.
const FoundingMemo = lazy(() => import("./site/FoundingMemo"));

// Site pages built so far; the rest show the coming-soon page.
const BUILT_PAGES = new Set(["/", "/how-it-works", "/pricing", "/our-story", "/for-agents", "/founding-memo"]);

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
          <Route
            path="/founding-memo"
            element={
              <Suspense fallback={<div className="memo-loading" />}>
                <FoundingMemo />
              </Suspense>
            }
          />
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
