import AppBar from "@/components/AppBar";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function ScanScreen() {
  const handleLoginScan = () => {
    // Navigation vers écran de scan avec type=1 (entrée)
    router.push({
      pathname: "/scan/qr",
      params: { type: "1" },
    });
  };

  const handleLogoutScan = () => {
    // Navigation vers écran de scan avec type=0 (sortie)
    router.push({
      pathname: "/scan/qr",
      params: { type: "0" },
    });
  };

  return (
    <View className="flex-1 bg-gray-50">
      <AppBar />
      <View className="flex-1 px-6 pt-8 items-center justify-center gap-6">
        <Text
          className="text-gray-700 text-2xl mb-4 text-center"
          style={{ fontFamily: "Tajawal-Bold" }}
        >
          مسح QR الحافلة
        </Text>

        {/* Bouton Entrée */}
        <TouchableOpacity
          onPress={handleLoginScan}
          className="bg-[#03904C] w-full rounded-2xl py-6 items-center shadow-md"
          style={{ elevation: 4 }}
        >
          <Ionicons name="log-in-outline" size={40} color="white" />
          <Text
            className="text-white text-xl mt-3"
            style={{ fontFamily: "Tajawal-Bold" }}
          >
            مسح تسجيل دخول الحافلة
          </Text>
        </TouchableOpacity>

        {/* Bouton Sortie */}
        <TouchableOpacity
          onPress={handleLogoutScan}
          className="bg-white border-2 border-[#03904C] w-full rounded-2xl py-6 items-center shadow-sm"
          style={{ elevation: 2 }}
        >
          <Ionicons name="log-out-outline" size={40} color="#03904C" />
          <Text
            className="text-[#03904C] text-xl mt-3"
            style={{ fontFamily: "Tajawal-Bold" }}
          >
            مسح تسجيل خروج الحافلة
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
