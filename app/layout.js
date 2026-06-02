import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Mohd Khalid Bin Saeed | Full Stack Developer",
  description: "Professional Portfolio Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <Toaster position="top-right" />

        {children}

      </body>
    </html>
  );
}