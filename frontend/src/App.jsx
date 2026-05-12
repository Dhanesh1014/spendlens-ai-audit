import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import AuditPage from "./pages/AuditPage";
import ReportPage from "./pages/ReportPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/audit"
          element={<AuditPage />}
        />
        
        <Route
  path="/report/:reportId"
  element={<ReportPage />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;