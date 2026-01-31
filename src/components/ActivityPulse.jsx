import { useEffect, useState } from "react";

export default function ActivityPulse({ universe }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const flag = localStorage.getItem(`pulse-${universe}`);
    if (flag === "on") setActive(true);
  }, [universe]);

  if (!active) return null;

  return <span style={{ color: "lime", marginLeft: 6 }}>●</span>;
}
