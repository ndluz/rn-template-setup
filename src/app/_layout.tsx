import { AuthProvider } from "@/contexts/authContexts";
import { Stack } from "expo-router";

export default function Layout() {
    return (
        <AuthProvider>
            <Stack>
                <Stack.Screen name="(protected)" options={{ headerShown: false, animation: "none"}} />
                <Stack.Screen name="signIn" options={{ title: "Entrar", animation: "none" }} />
            </Stack>
        </AuthProvider>
    )
}