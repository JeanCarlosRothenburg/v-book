import { Spacing } from '@/constants/theme';
import { StyleSheet, View } from 'react-native';
import ThemedIcon, { Icon } from '../atoms/themed-icon';
import { ThemedText } from '../atoms/themed-text';

type Props = {
  icon: Icon;
  message: string;
};

export default function EmptyState({ icon, message }: Props) {
  return (
    <View style={styles.container}>
      <ThemedIcon icon={icon} size="large" color="textSecondary" />
      <ThemedText themeColor="textSecondary">{message}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    rowGap: Spacing.two,
  },
});
