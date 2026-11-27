import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeLightbox } from "@/store/slices/postsSlice";
import { ImageLightboxModal } from "@/components/mycomponents/vartalap/modals/ImageLightboxModal";

export const PostMediaViewer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selectedMedia = useSelector(
    (state: RootState) => state.posts.selectedMediaForLightbox
  );

  return (
    <ImageLightboxModal
      isOpen={Boolean(selectedMedia)}
      onClose={() => dispatch(closeLightbox())}
      imageUrl={selectedMedia?.url}
      imageName={selectedMedia?.name || "Post Image"}
    />
  );
};

