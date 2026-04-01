import { Stack } from "expo-router";
import React from "react";
import Colors from "@/constants/colors";

export default function SettingsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: Colors.background },
        headerTintColor: Colors.textPrimary,
        contentStyle: { backgroundColor: Colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "SETTINGS",
          headerTitleStyle: {
            fontWeight: '800' as const,
            fontSize: 18,
            letterSpacing: 2,
            color: Colors.textPrimary,
          },
        }}
      />
    </Stack>
  );
}
