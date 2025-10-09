import { GoogleTagManager } from "@next/third-parties/google";
import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";
import { ThemeProvider } from "next-themes"; // ✅ for dark mode toggle

const inter = Inter({ subsets: ["latin"] });

// ✅ metadata allowed here because this is still a Server Component
export const metadata = {
  title: "Portfolio of Surendra Reddy Erusu - Software Engineer",
  description:
    "Portfolio of Surendra Reddy Erusu. Java Backend · Full Stack · iOS.",
  icons: {
      icon: "/download.jpeg", // or .ico depending on what you saved
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-black dark:bg-gray-900 dark:text-white`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={true}>
          <ToastContainer />
          <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem]">
            <Navbar />
            {children}
            <ScrollToTop />
          </main>
          <Footer />
        </ThemeProvider>
      </body>
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
    </html>
  );
}
