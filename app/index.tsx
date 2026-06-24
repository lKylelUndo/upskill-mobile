import { Button, ScrollView, Text, TextInput, View } from "react-native";

export default function Index() {
  return (
    <ScrollView>
      <View className="p-6 mt-40 gap-y-4">
        <Text className="text-4xl font-bold">Login</Text>
        <TextInput className="border text-xl rounded-lg">Email</TextInput>
        <TextInput className="border text-xl rounded-lg">Password</TextInput>
        <Button title="Login" />
      </View>
    </ScrollView>
  );
}
