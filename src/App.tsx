import { Bot, Ticket } from "lucide-react";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout, SiteHome, ComingSoon, SITE_PAGES } from "./site/Site";
import SignIn from "./signin/SignIn";
import PlatformShell from "./platform/PlatformShell";
import WorkspaceHome from "./platform/WorkspaceHome";
import EventOverview from "./platform/EventOverview";
import StudioComingSoon from "./platform/StudioComingSoon";
import FeatureMarketplace from "./platform/FeatureMarketplace";
import Contracts from "./platform/Contracts";
import Wallet from "./platform/Wallet";
import Financials from "./platform/Financials";
import GuestsAndRunSheet from "./platform/GuestsAndRunSheet";
import ModuleComingSoon from "./platform/ModuleComingSoon";

// Hash routes (#/...) so every screen has an address that works under a subpath like /bash/.
// Route changes render synchronously (no React transition), so the Platform can wrap them in a
// native View Transition.
export default function App() {
  return (
    <HashRouter useTransitions={false}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<SiteHome />} />
          {SITE_PAGES.filter((page) => page.path !== "/").map((page) => (
            <Route key={page.path} path={page.path} element={<ComingSoon title={page.label} />} />
          ))}
        </Route>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/platform" element={<PlatformShell />}>
          <Route index element={<WorkspaceHome />} />
          <Route path="event" element={<EventOverview />} />
          <Route path="marketplace/:featureId" element={<FeatureMarketplace />} />
          <Route path="studio" element={<StudioComingSoon />} />
          <Route path="contracts" element={<Contracts />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="financials" element={<Financials />} />
          <Route path="guests" element={<GuestsAndRunSheet />} />
          <Route
            path="ticketing"
            element={
              <ModuleComingSoon
                title="Ticketing"
                label="Not used for this event"
                text="Sofia's festa is by invitation."
                Icon={Ticket}
              />
            }
          />
          <Route
            path="agents"
            element={
              <ModuleComingSoon title="Agents" label="Coming soon" text="Ana's connected Agent and its mandate." Icon={Bot} />
            }
          />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
