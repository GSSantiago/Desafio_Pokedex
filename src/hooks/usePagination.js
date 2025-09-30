import { useState, useEffect, useCallback, useRef } from 'react';

import fetchPokeAPI from '../api/pokemon';

import { ITEMS_PER_PAGE } from '../constants/pagination';

export function usePagination() {
  const [data, setData] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const [offset, setOffset] = useState(0);

  const totalItemsRef = useRef(0);

  const fetchPage = useCallback(async (url) => {
    setLoading(true);
    try {
      const { results, count, next, previous } = await fetchPokeAPI(url);
      setData(results);
      setNextUrl(next);
      setPrevUrl(previous);

      if (!totalItemsRef.current) {
        totalItemsRef.current = count;
      }
    } catch (e) {
      throw e;
    } finally {
      setLoading(false);
    }
  }, []);

  const goNext = useCallback(() => {
    if (nextUrl) {
      fetchPage(nextUrl);
      setOffset(prev => prev + ITEMS_PER_PAGE);
    }
  }, [nextUrl, fetchPage]);

  const goPrevious = useCallback(() => {
    if (prevUrl) {
      fetchPage(prevUrl);
      setOffset(prev => Math.max(0, prev - ITEMS_PER_PAGE));
    }
  }, [prevUrl, fetchPage]);

  useEffect(() => {
    fetchPage();
  }, [fetchPage]);

  return {
    data,
    offset,
    totalItems: totalItemsRef.current,
    loading,
    goNext,
    goPrevious,
  };
}
