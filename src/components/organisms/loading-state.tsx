import { StyleSheet, View } from 'react-native';
import Spinner from '../atoms/spinner';

export default function LoadingState() {
  return (
    <View style={styles.container}>
      <Spinner />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
