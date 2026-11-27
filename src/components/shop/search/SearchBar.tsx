import React, { useState, useRef, useEffect } from "react";
import { Search, X, Loader2 } from "lucide-react";
import { useProductSearch } from "@/hooks/shop";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearchSubmit?: (query: string) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearchSubmit,
  className,
}) => {
  const {
    inputValue,
    setInputValue,
    suggestions,
    isSuggesting,
    clearSearch,
    applySuggestion,
  } = useProductSearch(300);

  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    onSearchSubmit?.(inputValue);
  };

  return (
    <div ref={wrapperRef} className={cn("relative w-full", className)}>
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
        <input
          type="text"
          value={inputValue}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setInputValue(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search products, brands, or categories..."
          aria-label="Search products"
          className="h-10 w-full rounded-full border border-input-border bg-input pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 transition-all"
        />
        {isSuggesting && (
          <Loader2 className="absolute right-9 size-3.5 animate-spin text-muted-foreground" />
        )}
        {inputValue && (
          <button
            type="button"
            onClick={() => {
              clearSearch();
              setIsOpen(false);
            }}
            aria-label="Clear search"
            className="absolute right-3 rounded-full p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </form>

      {/* Search Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl">
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground border-b border-border/50">
            Suggestions
          </div>
          <ul className="divide-y divide-border/30">
            {suggestions.map((term) => (
              <li key={term}>
                <button
                  type="button"
                  onClick={() => {
                    applySuggestion(term);
                    setIsOpen(false);
                    onSearchSubmit?.(term);
                  }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm hover:bg-muted/60 transition-colors"
                >
                  <Search className="size-3.5 text-muted-foreground shrink-0" />
                  <span className="truncate">{term}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
