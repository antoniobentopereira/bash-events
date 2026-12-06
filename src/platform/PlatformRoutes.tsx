import { Route, Routes } from "react-router-dom";
import PlatformShell from "./PlatformShell";
import WorkspaceHome from "./WorkspaceHome";
import EventOverview from "./EventOverview";
import StudioComingSoon from "./StudioComingSoon";
import CategoryPage from "./marketplace/CategoryPage";
import MarketplaceHome from "./marketplace/MarketplaceHome";
import SupplierPage from "./marketplace/SupplierPage";
import Contracts from "./Contracts";
import Wallet from "./Wallet";
import Financials from "./Financials";
import GuestsAndRunSheet from "./GuestsAndRunSheet";
import Ticketing from "./Ticketing";
import Agents from "./Agents";

/**
 * Every Platform screen under /platform, loaded as one piece the first time the visitor enters the Platform, so
 * the Site never downloads it (audit 4c N9) and moving between Platform screens never waits (the Tour's View
 * Transitions need a screen change to render at once).
 */
export default function PlatformRoutes() {
  return (
    <Routes>
      <Route element={<PlatformShell />}>
        <Route index element={<WorkspaceHome />} />
        <Route path="event" element={<EventOverview />} />
        <Route path="marketplace" element={<MarketplaceHome />} />
        <Route path="marketplace/:categoryId" element={<CategoryPage />} />
        <Route path="marketplace/:categoryId/:supplierId" element={<SupplierPage />} />
        <Route path="studio" element={<StudioComingSoon />} />
        <Route path="contracts" element={<Contracts />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="financials" element={<Financials />} />
        <Route path="guests" element={<GuestsAndRunSheet />} />
        <Route path="ticketing" element={<Ticketing />} />
        <Route path="agents" element={<Agents />} />
      </Route>
    </Routes>
  );
}
