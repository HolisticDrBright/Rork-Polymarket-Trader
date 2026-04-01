import { Stack } from "expo-router";
import React from "react";
import Colors from "@/constants/colors";

export default function DashboardLayout() {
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
          title: "METAPOLY",
          headerTitleStyle: {
            fontWeight: '800' as const,
            fontSize: 18,
            letterSpacing: 2,
            color: Colors.cyan,
          },
        }}
      />
    </Stack>
  );
}
