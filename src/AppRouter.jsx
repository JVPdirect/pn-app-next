"use client";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import DiscoLanding from "./screens/DiscoLanding.jsx";
import Showcase from "./screens/Showcase.jsx";

export default function AppRouter({ ProfileScreen }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProfileScreen />} />
        <Route path="/discovery" element={<DiscoLanding />} />
        <Route path="/discovery/:categorySlug" element={<DiscoLanding />} />
        <Route path="/discovery/:categorySlug/:subcategorySlug" element={<DiscoLanding />} />
        <Route path="/home" element={<Showcase />} />
      </Routes>
    </BrowserRouter>
  );
}
