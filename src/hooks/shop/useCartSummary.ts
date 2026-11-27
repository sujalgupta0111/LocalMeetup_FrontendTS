import { useSelector } from "react-redux";
import { selectCartSummary } from "@/store/shop/selectors";
import type { CartSummary } from "@/types/shop";

export const useCartSummary = (): CartSummary => {
  return useSelector(selectCartSummary);
};
