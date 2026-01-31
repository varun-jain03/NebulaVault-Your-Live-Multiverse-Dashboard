import ActivityPulse from "./ActivityPulse";

const tabs = ["artifacts", "creatures", "logs"];

export default function Tabs({ activeTab, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(tab => (
        <button
          className="tabBTN"
          key={tab}
          onClick={() => onChange(tab)}
          style={{ fontWeight: activeTab === tab ? "bold" : "normal" }}
        >
          {tab}
          <ActivityPulse universe={tab} />
        </button>
      ))}
    </div>
  );
}
