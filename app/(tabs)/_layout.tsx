import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#03904C",
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E5E7EB",
          borderTopWidth: 1,
          height: 80 + insets.bottom,
          paddingBottom: insets.bottom + 8,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontFamily: "Tajawal-Regular",
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="scan"
        options={{
          title: "مسح",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="qr-code-outline" size={size} color={color} />
          ),
          href: "/(tabs)/scan",
        }}
      />
      <Tabs.Screen
        name="bus"
        options={{
          title: "الحافلات",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bus-outline" size={size} color={color} />
          ),
          href: "/(tabs)/bus",
        }}
      />
      <Tabs.Screen
        name="clockings"
        options={{
          title: "التسجيلات",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time-outline" size={size} color={color} />
          ),
          href: "/(tabs)/clockings",
        }}
      />
    </Tabs>
  );
}
