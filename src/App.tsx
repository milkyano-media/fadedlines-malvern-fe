import "@/App.scss";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import AppRoutes from "@/routes";
import { ThemeProvider } from "@/ThemeProvider";
import "@fontsource-variable/inter";
import React, { useEffect } from "react";
import Color from "color";

const App: React.FC = () => {
    // Use Oakleigh light-theme palette defaults (white background, crisp black accents)
    const primaryColor = "#111111";
    const backgroundColor = "#ffffff";
    const borderColor = "#e5e5e5";
    const textColorPrimary = "#111111";
    const textColorSecondary = "#111111";
    const shadowColorParameter = "#000000";

    useEffect(() => {
        const shadowColorParameterOpacitied = Color(shadowColorParameter).alpha(0.1).hsl().toString();

        const primaryColor20 = Color(primaryColor).lightness(20).hsl().string();
        const primaryColor35 = Color(primaryColor).lightness(35).hsl().string();
        const primaryColor50 = Color(primaryColor).lightness(50).hsl().string();

        const textColorPrimary85 = Color(textColorPrimary).lightness(40).hsl().string();

        const colors = {
            "--primary-color-20": primaryColor20,
            "--primary-color-35": primaryColor35,
            "--primary-color-50": primaryColor50,
            "--primary-color": primaryColor,

            "--text-color-primary": textColorPrimary,
            "--text-color-primary-85": textColorPrimary85,

            "--text-color-secondary": textColorSecondary,

            "--background-color": backgroundColor,
            "--border-color": borderColor,

            "--shadow-color": shadowColorParameterOpacitied,
        };

        Object.entries(colors).forEach(([property, value]) => {
            if (value) {
                document.documentElement.style.setProperty(property, value);
            }
        });

        document.body.style.color = textColorSecondary;
        document.body.style.backgroundColor = backgroundColor;
    }, []);

    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme-light">
            <AuthProvider>
                <div className="App">
                    <AppRoutes />
                    <Toaster />
                </div>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;
