import { Pressable, Text } from "react-native";
import Icon, { IconProps } from "../atoms/Icon";

type Props = {
  icon: IconProps;
  label: string;
  isActive: boolean;
  onPress: () => void;
};

export default function NavItem({ icon, label, isActive, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive }}
    >
      <Icon name={icon.name} size={icon.size} />
      <Text>{label}</Text>
    </Pressable>
  );
}
