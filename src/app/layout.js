import { Poppins } from "next/font/google";
import "./globals.css";

// ✅ Import Poppins and set as a global variable
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"], // include all common weights
  variable: "--font-poppins",
});

export const metadata = {
  title: "Your Website Title",
  description: "Your website description here",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
