import React from "react";
import { Sparkles, Flame, Users, Volume2, VolumeX, HelpCircle } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { toggleMute } from "@/store/slices/viberSlice";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ViberFeedFilter } from "@/types/viber";

interface ViberHeaderProps {
  currentFilter: ViberFeedFilter;
  onFilterChange: (filter: ViberFeedFilter) => void;
  className?: string;
}

export const ViberHeader: React.FC<ViberHeaderProps> = ({
  currentFilter,
  onFilterChange,
  className,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const isMuted = useSelector((state: RootState) => state.viber.isMuted);

  const tabs: Array<{ id: ViberFeedFilter; label: string; icon: React.ReactNode }> = [
    { id: "for-you", label: "For You", icon: <Sparkles className="size-3.5" /> },
    { id: "following", label: "Following", icon: <Users className="size-3.5" /> },
    { id: "trending", label: "Trending", icon: <Flame className="size-3.5" /> },
  ];

  return (
    <header
      className={cn(
        "relative z-40 flex items-center justify-between w-full max-w-lg px-4 py-3 select-none",
        className
      )}
    >
      {/* Keyboard Shortcuts Tooltip */}
      <Tooltip>
        <TooltipTrigger
          render={
            <button
              type="button"
              className="hidden md:flex size-9 items-center justify-center rounded-full bg-black/40 text-white/80 backdrop-blur-md border border-white/10 hover:text-white hover:bg-black/60 transition-colors"
              aria-label="Keyboard Shortcuts"
            >
              <HelpCircle className="size-4" />
            </button>
          }
        />
        <TooltipContent side="bottom" className="text-xs bg-slate-900 text-white border-white/10 p-3 space-y-1">
          <p className="font-bold text-primary mb-1">Keyboard Controls:</p>
          <p>• <kbd className="px-1 py-0.5 bg-slate-800 rounded">↓</kbd> or <kbd className="px-1 py-0.5 bg-slate-800 rounded">J</kbd> : Next Reel</p>
          <p>• <kbd className="px-1 py-0.5 bg-slate-800 rounded">↑</kbd> or <kbd className="px-1 py-0.5 bg-slate-800 rounded">K</kbd> : Prev Reel</p>
          <p>• <kbd className="px-1 py-0.5 bg-slate-800 rounded">Space</kbd> : Play / Pause</p>
          <p>• <kbd className="px-1 py-0.5 bg-slate-800 rounded">M</kbd> : Mute / Unmute</p>
          <p>• <kbd className="px-1 py-0.5 bg-slate-800 rounded">L</kbd> : Like Reel</p>
        </TooltipContent>
      </Tooltip>

      {/* Center Feed Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/10 backdrop-blur-md mx-auto shadow-md">
        {tabs.map((tab) => {
          const isActive = currentFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onFilterChange(tab.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all",
                isActive
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-white/75 hover:text-white"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Sound toggle button */}
      <button
        type="button"
        onClick={() => dispatch(toggleMute())}
        className="flex size-9 items-center justify-center rounded-full bg-black/40 text-white/80 backdrop-blur-md border border-white/10 hover:text-white hover:bg-black/60 transition-colors"
        title={isMuted ? "Unmute sound" : "Mute sound"}
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
      >
        {isMuted ? (
          <VolumeX className="size-4 text-rose-400" />
        ) : (
          <Volume2 className="size-4 text-primary" />
        )}
      </button>
    </header>
  );
};
