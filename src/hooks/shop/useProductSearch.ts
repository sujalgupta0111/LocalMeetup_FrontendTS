import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { setSearchQuery } from "@/store/shop/filterSlice";
import { productApi } from "@/api/shop";

export const useProductSearch = (debounceMs = 300) => {
  const dispatch = useDispatch<AppDispatch>();
  const storedQuery = useSelector(
    (state: RootState) => state.shopFilters.searchQuery
  );

  const [inputValue, setInputValue] = useState(storedQuery);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);

  // Sync external filter resets
  useEffect(() => {
    setInputValue(storedQuery);
  }, [storedQuery]);

  // Debounced search query update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== storedQuery) {
        dispatch(setSearchQuery(inputValue));
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [inputValue, storedQuery, debounceMs, dispatch]);

  // Fetch search suggestions
  useEffect(() => {
    let active = true;
    const trimmed = inputValue.trim();

    if (!trimmed) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsSuggesting(true);
        const list = await productApi.getSearchSuggestions(trimmed);
        if (active) setSuggestions(list);
      } catch {
        if (active) setSuggestions([]);
      } finally {
        if (active) setIsSuggesting(false);
      }
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [inputValue]);

  const clearSearch = useCallback(() => {
    setInputValue("");
    setSuggestions([]);
    dispatch(setSearchQuery(""));
  }, [dispatch]);

  const applySuggestion = useCallback(
    (term: string) => {
      setInputValue(term);
      setSuggestions([]);
      dispatch(setSearchQuery(term));
    },
    [dispatch]
  );

  return {
    inputValue,
    setInputValue,
    suggestions,
    isSuggesting,
    clearSearch,
    applySuggestion,
  };
};
