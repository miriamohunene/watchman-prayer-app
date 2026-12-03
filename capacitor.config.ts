import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.watchman.prayer",
  appName: "WatchMan",
  webDir: "dist/public",
  bundledWebRuntime: false,
  backgroundColor: "#070816",
  ios: {
    contentInset: "automatic",
  },
  android: {
    backgroundColor: "#070816",
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: "#070816",
      showSpinner: false,
    },
  },
};

export default config;
