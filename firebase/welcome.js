import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import "../firebaseConfig";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Hello</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h1: {
	  fontSize: 24,
	  fontWeight: 'bold',
  },
});
