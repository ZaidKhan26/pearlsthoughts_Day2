import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
    title: "Shedula — Medical Appointment Scheduling",
    description: "Book appointments with top specialists instantly. Your health, our priority.",
    keywords: "medical appointments, doctor booking, healthcare scheduling, Shedula",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    );
}
