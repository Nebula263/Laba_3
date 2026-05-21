import { useEffect, useState } from "react";
import { api } from "../api";

export function useStatistics(enabled) {
  const [aggregate, setAggregate] = useState(null);
  const [categoryStats, setCategoryStats] = useState([]);
  const [priceStats, setPriceStats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      api.getStatistics(),
      api.getCategoryStats(),
      api.getPriceStats(),
    ])
      .then(([agg, categories, prices]) => {
        if (cancelled) return;
        setAggregate(agg);
        setCategoryStats(categories);
        setPriceStats(prices);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { aggregate, categoryStats, priceStats, loading, error };
}
