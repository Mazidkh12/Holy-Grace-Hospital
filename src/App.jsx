import { useState } from "react";
import { globalStyles } from "./theme";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Pharmacy from "./pages/Pharmacy";
import Billing from "./pages/Billing";
import Emergency from "./pages/Emergency";

const pages = {
  dashboard:    Dashboard,
  appointments: Appointments,
  patients:     Patients,
  doctors:      Doctors,
  pharmacy:     Pharmacy,
  billing:      Billing,
  emergency:    Emergency,
};

export default function App() {
  const [page, setPage] = useState("dashboard");

  const PageComponent = pages[page] || Dashboard;

  return (
    <>
      <style>{globalStyles}</style>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar current={page} onNav={setPage} />
        <main style={{ flex: 1, padding: "36px 36px", overflowY: "auto", maxHeight: "100vh", background: "#FAF7F2" }}>
          <PageComponent key={page} onNav={setPage} />
        </main>
      </div>
    </>
  );
}
