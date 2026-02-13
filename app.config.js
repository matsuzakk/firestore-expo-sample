/**
 * Expo configuration with Firebase (React Native Firebase) support.
 * Environment variables are used for Firebase credential file paths.
 * Load .env file for local development.
 */
require("dotenv").config();
const fs = require("fs");
const path = require("path");

// Firebase credential file paths (from env or default locations)
const googleServicesJson =
  process.env.GOOGLE_SERVICES_JSON_PATH ?? "./google-services.json";
const googleServicesPlist =
  process.env.GOOGLE_SERVICES_PLIST_PATH ?? "./GoogleService-Info.plist";

// Only enable Firebase config if credential files exist
const hasAndroidConfig = fs.existsSync(path.resolve(googleServicesJson));
const hasIosConfig = fs.existsSync(path.resolve(googleServicesPlist));

module.exports = {
  expo: {
    name: "firestore-expo-sample",
    slug: "firestore-expo-sample",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },
    ios: {
      supportsTablet: true,
      ...(hasIosConfig && { googleServicesFile: googleServicesPlist }),
      bundleIdentifier:
        process.env.EXPO_PUBLIC_BUNDLE_ID ?? "com.firestoreexposample.app",
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
      ...(hasAndroidConfig && { googleServicesFile: googleServicesJson }),
      package:
        process.env.EXPO_PUBLIC_ANDROID_PACKAGE ??
        "com.firestoreexposample.app",
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: "./assets/favicon.png",
    },
    plugins: [
      "@react-native-firebase/app",
      [
        "expo-build-properties",
        {
          ios: {
            useFrameworks: "static",
            forceStaticLinking: ["RNFBApp", "RNFBFirestore"], // ビルドエラー回避のために追加
          },
        },
      ],
    ],
  },
};
