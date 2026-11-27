import React from "react";
import { useViberFeed } from "@/hooks/viber";
import {
  ViberLayout,
  ViberReelFeed,
  ViberCommentsDrawer,
  ViberShareModal,
  ViberMoreOptions,
} from "@/components/viber";

export const ViberPage: React.FC = () => {
  const {
    reels,
    feedFilter,
    isLoading,
    hasMore,
    changeFilter,
    fetchMore,
    refreshFeed,
  } = useViberFeed();

  return (
    <div className="relative flex h-full w-full flex-1 min-h-0 overflow-hidden bg-background">
      <ViberLayout
        currentFilter={feedFilter}
        onFilterChange={changeFilter}
      >
        <ViberReelFeed
          reels={reels}
          isLoading={isLoading}
          hasMore={hasMore}
          onLoadMore={fetchMore}
          onRefresh={refreshFeed}
        />
      </ViberLayout>

      {/* Global Viber Modals & Drawers */}
      <ViberCommentsDrawer />
      <ViberShareModal />
      <ViberMoreOptions />
    </div>
  );
};

export default ViberPage;

