import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@doto/ui";
import { greet } from "@doto/shared";
import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Collaborative Doto - Mobile</Text>
      <Text style={styles.greeting}>{greet("Mobile User")}</Text>
      <View style={styles.card}>
        <Button onClick={() => setCount(count + 1)}>Count is {count}</Button>
      </View>
      <Text style={styles.instructions}>
        Tap the button to increment the counter
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  greeting: {
    fontSize: 18,
    marginBottom: 20,
  },
  card: {
    marginVertical: 20,
  },
  instructions: {
    fontSize: 14,
    color: "#888",
    marginTop: 20,
  },
});
