import React from "react";
import { Sparkles, Users, Flame, BookOpen, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PostsFeedFilter } from "@/types/posts";

interface PostsHeaderProps {
  currentFilter: PostsFeedFilter;
  onFilterChange: (filter: PostsFeedFilter) => void;
  onCreateClick?: () => void;
  className?: string;
}

export const PostsHeader: React.FC<PostsHeaderProps> = ({
  currentFilter,
  onFilterChange,
  onCreateClick,
  className,
}) => {
  const tabs: Array<{ id: PostsFeedFilter; label: string; icon: React.ReactNode }> = [
    { id: "all", label: "All Posts", icon: <Sparkles className="size-3.5" /> },
    { id: "following", label: "Following", icon: <Users className="size-3.5" /> },
    { id: "trending", label: "Trending", icon: <Flame className="size-3.5" /> },
    { id: "blogs", label: "Articles", icon: <BookOpen className="size-3.5" /> },
  ];

  return (
    <div
      className={cn(
        "sticky top-0 z-20 flex items-center justify-between w-full max-w-xl mx-auto px-4 py-3 bg-background/85 backdrop-blur-md border-b border-border/50",
        className
      )}
    >
      {/* Category Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = currentFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onFilterChange(tab.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* New Post Button */}
      {onCreateClick && (
        <Button
          type="button"
          size="sm"
          onClick={onCreateClick}
          className="rounded-full gap-1.5 font-semibold shrink-0 ml-2 shadow-sm"
        >
          <PlusCircle className="size-4" />
          <span className="hidden sm:inline">New Post</span>
        </Button>
      )}
    </div>
  );
};

