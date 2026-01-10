import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Landing from "@/pages/Landing";
import MVPFlow from "@/pages/MVPFlow";
import WearableTracking from "@/pages/WearableTracking";
import Dashboard from "@/pages/Dashboard";
import Gamification from "@/pages/Gamification";
import Counsellor from "@/pages/Counsellor";
import About from "@/pages/About";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/mvp-flow" element={<MVPFlow />} />
          <Route path="/wearable-tracking" element={<WearableTracking />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/gamification" element={<Gamification />} />
          <Route path="/counsellor" element={<Counsellor />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
