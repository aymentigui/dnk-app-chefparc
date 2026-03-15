import { Stack } from "expo-router";

export default function ScanLayout() {
  return (
    <Stack initialRouteName="index" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="qr" />
    </Stack>
  );
}
