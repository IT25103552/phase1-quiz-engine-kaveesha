import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [state, setState] = useState({
    data: null,
    loading: Boolean(url),
    error: null,
  });

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();

    async function fetchData() {
      setState({ data: null, loading: true, error: null });

      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Question service returned ${response.status}.`);
        }

        const result = await response.json();

        if (
          result.response_code !== 0 ||
          !Array.isArray(result.results) ||
          result.results.length === 0
        ) {
          throw new Error('No questions were available for that selection.');
        }

        if (!controller.signal.aborted) {
          setState({
            data: result.results,
            loading: false,
            error: null,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({
            data: null,
            loading: false,
            error: error instanceof Error
              ? error
              : new Error('Questions could not be loaded.'),
          });
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url]);

  return state;
}