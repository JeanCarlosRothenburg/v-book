import { StyleSheet, Text, View } from 'react-native';

export default function ErrorState() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ops! Ocorreu um erro ao abrir esta tela.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
  },
});
