import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Payout from "./pages/Payout/Payout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default → UPI */}
        <Route path="/" element={<Navigate to="/Payout?method=upi" replace />} />
        <Route path="/Payout" element={<Payout />} />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/Payout?method=upi" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
