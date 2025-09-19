import React from "react";
import { View, Text, Button } from "react-native";

export default function GenerateScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Generate Screen (Upload + Generate)</Text>
      <Button title="Go to Result" onPress={() => navigation.navigate("Result")} />
    </View>
  );
}
