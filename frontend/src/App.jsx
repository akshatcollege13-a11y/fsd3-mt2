import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";

// Update these constants with your actual Name and Roll Number
const STUDENT_NAME = "Your Name";
const STUDENT_ROLL_NUMBER = "Your Roll Number";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <div className="app-content-wrap">
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/submit" element={<SubmitComplaint />} />
              <Route path="/complaints" element={<Complaints />} />
              <Route path="/complaints/:id" element={<ComplaintDetails />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <footer className="app-footer">
            <p className="footer-brand">
              Campus Facility Complaint Management System
            </p>
            <p className="footer-meta">
              Submitted by: <strong>{STUDENT_NAME}</strong> | Roll No:{" "}
              <strong>{STUDENT_ROLL_NUMBER}</strong>
            </p>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
