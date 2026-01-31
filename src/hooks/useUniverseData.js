import { useEffect, useRef, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase/firebase";

const PAGE_SIZE = 5;

export function useUniverseData(universe) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [freeze, setFreeze] = useState(false);

  const bufferRef = useRef([]);
  const scrollRef = useRef(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(universe));
    if (saved) {
      setItems(saved.items);
      setPage(saved.page);
      setFreeze(saved.freeze);
      scrollRef.current = saved.scroll;
    }
  }, [universe]);

  useEffect(() => {
    const universeRef = ref(db, universe);

    return onValue(universeRef, snap => {
      const data = Object.values(snap.val() || {});

      localStorage.setItem(`pulse-${universe}`, "on");

      if (freeze) {
        bufferRef.current = data;
      } else {
        setItems(data);
      }
    });
  }, [universe, freeze]);

  useEffect(() => {
    localStorage.setItem(
      universe,
      JSON.stringify({
        items,
        page,
        freeze,
        scroll: scrollRef.current
      })
    );
  }, [items, page, freeze, universe]);

  const toggleFreeze = () => {
    if (freeze) {
      setItems(bufferRef.current);
      bufferRef.current = [];
      localStorage.removeItem(`pulse-${universe}`);
    }
    setFreeze(!freeze);
  };

  const paginatedItems = items.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return {
    paginatedItems,
    page,
    setPage,
    freeze,
    toggleFreeze,
    scrollRef
  };
}
