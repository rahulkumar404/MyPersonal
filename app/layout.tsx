import "./globals.css";
import Navbar from "./component/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex">
        <Navbar />
        <main className="flex-1 mt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
