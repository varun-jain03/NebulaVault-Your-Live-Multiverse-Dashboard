import { useEffect } from "react";
import { useUniverseData } from "../hooks/useUniverseData";
import Pagination from "./Pagination";

export default function Universe({ universe }) {
  const {
    paginatedItems,
    page,
    setPage,
    freeze,
    toggleFreeze,
    scrollRef
  } = useUniverseData(universe);

  useEffect(() => {
    window.scrollTo(0, scrollRef.current);
  }, []);

  return (
    <div className="universe">
      <h2 className="universe-name">{universe.toUpperCase()}</h2>

      <button onClick={toggleFreeze} className="freezeBTN">
        {freeze ? "Unfreeze Time" : "Freeze Time"}
      </button>
      <div className="list-container">
        {paginatedItems.map((item, i) => (
          <div key={i} className="list">{item.name}</div>
        ))}
      </div>

      <Pagination page={page} setPage={setPage} />
    </div>
  );
}
