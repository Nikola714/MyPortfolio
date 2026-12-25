import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { GraphicDesign } from "./pages/GraphicDesign";
import { Home } from "./pages/Home";
import { Other } from "./pages/Other";
import { ThreeD } from "./pages/ThreeD";
import { WebDevelopment } from "./pages/WebDevelopment";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="web-development" element={<WebDevelopment />} />
        <Route path="3d" element={<ThreeD />} />
        <Route path="graphic-design" element={<GraphicDesign />} />
        <Route path="other" element={<Other />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}