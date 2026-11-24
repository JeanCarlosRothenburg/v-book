import { Text as RNText } from "react-native";

type Text = {
  value: string;
  size: number;
};

export default function Text({ value, size }: Text) {
  return <RNText>{value}</RNText>;
}
