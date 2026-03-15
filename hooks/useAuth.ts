import { usePathname, useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    checkToken();
  }, []);

  const checkToken = async () => {
    const t = await SecureStore.getItemAsync("token");
    setToken(t);
    setLoading(false);
    if (t) {
      // verify if we are not in path start with /tabs
      if (pathname === "/login") {
        const type = await SecureStore.getItemAsync("type");
        router.replace("/(tabs)/scan");
      }
    } else {
      // verify if we are not in login
      if (pathname !== "/login") {
        router.replace("/login");
      }
    }
  };

  const login = async (
    t: string,
    email: string,
    password: string,
    type: number,
  ) => {
    await SecureStore.setItemAsync("token", t);
    await SecureStore.setItemAsync("email", email);
    await SecureStore.setItemAsync("password", password);
    await SecureStore.setItemAsync("type", String(type));
    router.replace("/(tabs)/scan");
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync("token");
    // On garde email + password
    setToken(null);
    router.replace("/login");
  };

  return { token, loading, login, logout };
}
