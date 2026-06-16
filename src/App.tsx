import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import Dashboard from "@/pages/Dashboard";
import Shearing from "@/pages/core-stacking/Shearing";
import CoreAssembly from "@/pages/core-stacking/CoreAssembly";
import LowVoltage from "@/pages/coil-winding/LowVoltage";
import HighVoltage from "@/pages/coil-winding/HighVoltage";
import InsulationFitting from "@/pages/body-assembly/InsulationFitting";
import DryingTreatment from "@/pages/vacuum-drying/DryingTreatment";
import OilFilling from "@/pages/final-assembly/OilFilling";
import Degasification from "@/pages/final-assembly/Degasification";
import RatioPolarity from "@/pages/factory-test/RatioPolarity";
import NoLoad from "@/pages/factory-test/NoLoad";
import PartialDischarge from "@/pages/factory-test/PartialDischarge";
import WithstandVoltage from "@/pages/factory-test/WithstandVoltage";
import Packaging from "@/pages/packaging-shipping/Packaging";
import Shipping from "@/pages/packaging-shipping/Shipping";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/core-stacking/shearing" element={<Shearing />} />
          <Route path="/core-stacking/assembly" element={<CoreAssembly />} />
          <Route path="/coil-winding/low-voltage" element={<LowVoltage />} />
          <Route path="/coil-winding/high-voltage" element={<HighVoltage />} />
          <Route path="/body-assembly/insulation" element={<InsulationFitting />} />
          <Route path="/vacuum-drying/treatment" element={<DryingTreatment />} />
          <Route path="/final-assembly/oil-filling" element={<OilFilling />} />
          <Route path="/final-assembly/degasification" element={<Degasification />} />
          <Route path="/factory-test/ratio-polarity" element={<RatioPolarity />} />
          <Route path="/factory-test/no-load" element={<NoLoad />} />
          <Route path="/factory-test/partial-discharge" element={<PartialDischarge />} />
          <Route path="/factory-test/withstand-voltage" element={<WithstandVoltage />} />
          <Route path="/packaging-shipping/packaging" element={<Packaging />} />
          <Route path="/packaging-shipping/shipping" element={<Shipping />} />
        </Route>
      </Routes>
    </Router>
  );
}
