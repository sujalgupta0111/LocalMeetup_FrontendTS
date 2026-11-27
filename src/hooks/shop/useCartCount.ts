import { useSelector } from "react-redux";
import { selectCartTotalQuantity } from "@/store/shop/selectors";

export const useCartCount = (): number => {
  return useSelector(selectCartTotalQuantity);
};
