// useFetch.js
import { useState, useEffect } from "react";

export default function useFetch(apiCall, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiCall().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, deps);

  return { data, loading };
}
