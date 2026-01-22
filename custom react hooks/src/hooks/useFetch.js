import { useState, useEffect } from "react";

function useFetch(fetchFn, initialValue) {
  const [fechedData, setFechedData] = useState(initialValue);
  const [isFetching, setIsFetching] = useState();
  const [error, setError] = useState();

  useEffect(() => {
    async function fetchData() {
      setIsFetching(true);
      try {
        const data = await fetchFn();
        setFechedData(data);
      } catch (error) {
        setError({ message: error.message || "Failed to fetch data." });
      }

      setIsFetching(false);
    }

    fetchData();
  }, [fetchFn]);

  return {
    fechedData,
    setFechedData,
    isFetching,
    error,
  }
}

export default useFetch