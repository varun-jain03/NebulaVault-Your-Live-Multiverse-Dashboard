import { useState } from "react";
import Tabs from "./components/Tabs";
import Universe from "./components/Universe";

const TABS = ["artifacts", "creatures", "logs"];

export default function App() {
  const [activeTab, setActiveTab] = useState(
    localStorage.getItem("activeTab") || "artifacts"
  );

  const changeTab = (tab) => {
    localStorage.setItem("activeTab", tab);
    setActiveTab(tab);
  };

  return (
    <div>
      <h1 className="heading">NebulaVault — Your Live Multiverse Dashboard</h1>
      <div className="main-container">
        <Tabs activeTab={activeTab} onChange={changeTab} />
        <Universe universe={activeTab} />
      </div>
    </div>
  );
}
