import { Routes, Route } from "react-router-dom";

import DashboardPage from "../pages/Dashboard";
import DiseasesPage from "../pages/Diseases";
import SymptomsPage from "../pages/Symptoms";
import VisitsPage from "../pages/Visits";
import AnalysesPage from "../pages/Analyses";
import SettingsPage from "../pages/Settings";

import Layout from "../shared/ui/Layout";

export function AppRouter() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />

        <Route
          path="/diseases"
          element={<DiseasesPage />}
        />

        <Route
          path="/symptoms"
          element={<SymptomsPage />}
        />

        <Route
          path="/visits"
          element={<VisitsPage />}
        />

        <Route
          path="/analyses"
          element={<AnalysesPage />}
        />

        <Route
          path="/settings"
          element={<SettingsPage />}
        />
      </Routes>
    </Layout>
  );
}