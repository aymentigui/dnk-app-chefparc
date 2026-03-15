import AppBar from "@/components/AppBar";
import { scanApi } from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router, useLocalSearchParams } from "expo-router";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Step = "bus" | "driver";

export default function QrScanScreen() {
  const { type } = useLocalSearchParams<{ type: string }>();
  const scanType = parseInt(type || "0");

  const [permission, requestPermission] = useCameraPermissions();
  const [step, setStep] = useState<Step>("bus");
  const [busQr, setBusQr] = useState<string>("");
  const [driverQr, setDriverQr] = useState<string>("");
  const [isScanning, setIsScanning] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const scanLock = useRef(false);

  // Demander la permission si nécessaire
  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-lg mb-4" style={{ fontFamily: "Tajawal-Medium" }}>
          نحتاج إلى الإذن لاستخدام الكاميرا
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-[#03904C] px-6 py-3 rounded-lg"
        >
          <Text className="text-white" style={{ fontFamily: "Tajawal-Bold" }}>
            منح الإذن
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!isScanning || scanLock.current) return;

    scanLock.current = true;
    setIsScanning(false);

    if (step === "bus") {
      setBusQr(data);
      // Réactiver le scan après un délai
      //   setTimeout(() => {
      //     setIsScanning(true);
      //     scanLock.current = false;
      //   }, 500);
    } else {
      setDriverQr(data);
      setIsScanning(false);
      scanLock.current = false;
    }
  };

  const resetToBusScan = () => {
    setBusQr("");
    setDriverQr("");
    setStep("bus");
    setIsScanning(true);
    scanLock.current = false;
  };

  const handleRetry = () => {
    resetToBusScan();
  };

  const handleConfirm = async () => {
    if (!busQr || !driverQr) {
      Alert.alert("خطأ", "الرجاء مسح رمزي الحافلة والسائق");
      return;
    }

    setIsLoading(true);
    try {
      const response = await scanApi.submitScan({
        type: scanType,
        matricule: busQr,
        conducteur_matricule: driverQr,
      });

      if (response.status === 200) {
        Alert.alert("نجاح", "تم تسجيل الدخول بنجاح");
        router.back();
      } else {
        Alert.alert("خطأ", "فشل في تسجيل الدخول");
      }
    } catch (error: any) {
      if (error.response.data.data) {
        Alert.alert(error.response.data.data.message);
      } else {
        Alert.alert("خطأ في الاتصال بخادم");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    router.back();
  };

  // Écran de confirmation après les deux scans
  if (busQr && step === "bus") {
    return (
      <View className="flex-1 bg-gray-50">
        <AppBar />
        <View className="flex-1 p-6">
          <TouchableOpacity
            onPress={handleCancel}
            className="mb-4 flex-row items-center"
          >
            <Ionicons name="arrow-forward" size={24} color="#03904C" />
            <Text
              className="text-[#03904C] mr-2"
              style={{ fontFamily: "Tajawal-Medium" }}
            >
              رجوع
            </Text>
          </TouchableOpacity>

          <ScrollView className="flex-1">
            <View className="bg-white rounded-2xl p-6 shadow-md">
              <Text
                className="text-2xl text-center mb-6"
                style={{ fontFamily: "Tajawal-Bold" }}
              >
                تأكيد المعلومات
              </Text>

              <View className="mb-4 p-4 bg-gray-50 rounded-xl">
                <Text
                  className="text-gray-600 mb-2"
                  style={{ fontFamily: "Tajawal-Medium" }}
                >
                  الحافلة :
                </Text>
                <Text
                  className="text-lg text-[#03904C]"
                  style={{ fontFamily: "Tajawal-Bold" }}
                >
                  {busQr}
                </Text>
              </View>

              <View className="gap-4">
                <TouchableOpacity
                  onPress={handleRetry}
                  className="bg-gray-200 rounded-xl py-4 items-center flex-row justify-center"
                  disabled={isLoading}
                >
                  <Ionicons name="refresh" size={24} color="#4B5563" />
                  <Text
                    className="text-gray-700 mr-2"
                    style={{ fontFamily: "Tajawal-Bold" }}
                  >
                    اعادة المحاولة
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setStep("driver");
                    setIsScanning(true);
                    scanLock.current = false;
                  }}
                  className="mt-6 bg-[#03904C] px-6 py-3 rounded-lg flex-row justify-center items-center gap-2"
                >
                  <Ionicons name="camera" size={24} color="white" />
                  <Text
                    className="text-white mr-2"
                    style={{ fontFamily: "Tajawal-Bold" }}
                  >
                    امسح السائق الان
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    );
  }

  if (step === "driver" && busQr && driverQr) {
    return (
      <View className="flex-1 bg-gray-50">
        <AppBar />
        <View className="flex-1 p-6">
          <TouchableOpacity
            onPress={handleCancel}
            className="mb-4 flex-row items-center"
          >
            <Ionicons name="arrow-forward" size={24} color="#03904C" />
            <Text
              className="text-[#03904C] mr-2"
              style={{ fontFamily: "Tajawal-Medium" }}
            >
              رجوع
            </Text>
          </TouchableOpacity>

          <ScrollView className="flex-1">
            <View className="bg-white rounded-2xl p-6 shadow-md">
              <Text
                className="text-2xl text-center mb-6"
                style={{ fontFamily: "Tajawal-Bold" }}
              >
                تأكيد المعلومات
              </Text>

              <View className="mb-4 p-4 bg-gray-50 rounded-xl">
                <Text
                  className="text-gray-600 mb-2"
                  style={{ fontFamily: "Tajawal-Medium" }}
                >
                  الحافلة :
                </Text>
                <Text
                  className="text-lg text-[#03904C]"
                  style={{ fontFamily: "Tajawal-Bold" }}
                >
                  {busQr}
                </Text>
              </View>

              <View className="mb-6 p-4 bg-gray-50 rounded-xl">
                <Text
                  className="text-gray-600 mb-2"
                  style={{ fontFamily: "Tajawal-Medium" }}
                >
                  السائق :
                </Text>
                <Text
                  className="text-lg text-[#03904C]"
                  style={{ fontFamily: "Tajawal-Bold" }}
                >
                  {driverQr}
                </Text>
              </View>

              <View className="gap-4">
                <TouchableOpacity
                  onPress={handleRetry}
                  className="bg-gray-200 rounded-xl py-4 items-center flex-row justify-center"
                  disabled={isLoading}
                >
                  <Ionicons name="refresh" size={24} color="#4B5563" />
                  <Text
                    className="text-gray-700 mr-2"
                    style={{ fontFamily: "Tajawal-Bold" }}
                  >
                    اعادة المحاولة
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={handleConfirm}
                  className="bg-[#03904C] rounded-xl py-4 items-center flex-row justify-center"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator color="white" />
                  ) : (
                    <>
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color="white"
                      />
                      <Text
                        className="text-white mr-2"
                        style={{ fontFamily: "Tajawal-Bold" }}
                      >
                        تأكيد
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    );
  }

  // Écran de scan
  return (
    <View className="flex-1 bg-black">
      <AppBar />
      <CameraView
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        style={{ flex: 1 }}
      >
        <View className="flex-1 bg-black/50">
          <View className="flex-1 p-6">
            <TouchableOpacity
              onPress={handleCancel}
              className="mb-4 flex-row items-center"
            >
              <Ionicons name="arrow-forward" size={24} color="white" />
              <Text
                className="text-white mr-2"
                style={{ fontFamily: "Tajawal-Medium" }}
              >
                رجوع
              </Text>
            </TouchableOpacity>

            <View className="flex-1 items-center justify-center">
              <View className="w-64 h-64 border-4 border-white rounded-2xl" />

              <Text
                className="text-white text-2xl mt-8"
                style={{ fontFamily: "Tajawal-Bold" }}
              >
                {step === "bus" ? "امسح رمز الحافلة" : "امسح رمز السائق"}
              </Text>

              {step === "bus" && busQr && (
                <View className="mt-4 p-3 bg-white/20 rounded-lg">
                  <Text
                    className="text-white"
                    style={{ fontFamily: "Tajawal-Medium" }}
                  >
                    {busQr}
                  </Text>
                </View>
              )}

              {/* {step === "driver" && busQr && !driverQr && (
                <TouchableOpacity
                  onPress={() => {
                    setIsScanning(true);
                    scanLock.current = false;
                  }}
                  className="mt-6 bg-[#03904C] px-6 py-3 rounded-lg flex-row items-center"
                >
                  <Ionicons name="camera" size={24} color="white" />
                  <Text
                    className="text-white mr-2"
                    style={{ fontFamily: "Tajawal-Bold" }}
                  >
                    امسح السائق الان
                  </Text>
                </TouchableOpacity>
              )} */}
            </View>
          </View>
        </View>
      </CameraView>
    </View>
  );
}
