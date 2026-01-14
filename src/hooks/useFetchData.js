import { useEffect, useState } from 'react';
import { API_BASE } from '../api/apiConfig';

const cache = {};

export const useFetchData = (endpoint) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!endpoint) return;

    if (cache[endpoint]) {
      setData(cache[endpoint]);
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(API_BASE + endpoint);
        const json = await res.json();
        cache[endpoint] = json;
        setData(json);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint]);

  return { data, loading };
};
