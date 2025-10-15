import "./globals.css";
import AuthProvider from "@/context/AuthProvider";

export const metadata = {
  title: "Employee Management App",
  description: "Login and Dashboard system with Admin/Employee access",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased relative min-h-screen w-full bg-black text-white overflow-hidden">
        {/* 🎨 Background layers */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
        <div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] mx-auto rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)] blur-2xl opacity-70" />

        {/* ✅ App context provider without extra wrapper */}
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
