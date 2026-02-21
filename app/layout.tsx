import { Inter } from "next/font/google";
import { Header } from "./components/header";
import "./globals.css";


const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>
          <Header/>
          {children}
      </body>
    </html>
  );
}
