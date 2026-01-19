import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { createContext, PropsWithChildren, useEffect, useState } from "react";

type AuthState = {
    isLoggedIn: boolean;
    isReady: boolean;
    signIn: () => void;
    signOut: ()=> void;
}

const AUTH_STORAGE_KEY = "@auth:auth-state";

export const AuthContext =  createContext<AuthState>({} as AuthState);

export function AuthProvider({ children }: PropsWithChildren) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isReady, setIsReady] = useState(false);

    async function asyncStorageState(newState: { isLoggedIn: boolean }) {
        try {
            await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newState))

        } catch (error) {
            console.log("ERROR_SET_AUTH_STORAGE_STATE: ", error)
        }
    }

    function signIn() {
        setIsLoggedIn(true);
        asyncStorageState({ isLoggedIn: true})
        router.replace("/")
    }

    function signOut() {
        setIsLoggedIn(false);
        asyncStorageState({ isLoggedIn: false })
        router.replace("/signIn")
    }

    useEffect(() => {
        async function loadStorageState() {
            try {
                await new Promise((resolve) => setTimeout(resolve, 3000))
                const storageState = await AsyncStorage.getItem(AUTH_STORAGE_KEY)
                const loginData =  storageState ? JSON.parse(storageState) : null
                setIsLoggedIn(loginData ?? false)
            } catch (error) {
                console.log("ERROR_GET_AUTH_STORAGE_STATE: ", error)

            } finally {
                setIsReady(true)
            }
        }
        loadStorageState()
    })

    return (
        <AuthContext.Provider value={{ isLoggedIn, signIn, signOut, isReady }} >
            {children}
        </AuthContext.Provider>
    )
}