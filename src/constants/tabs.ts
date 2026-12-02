import { Icon } from "@/components/atoms/themed-icon";
import { BookStack, ShopWindow, SimpleCart } from "iconoir-react-native";

export const tabIcons: Record<string, Icon> = {
  index: ShopWindow,
  cart: SimpleCart,
  library: BookStack,
};
