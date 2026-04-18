import { Libre_Baskerville } from "next/font/google";
import "./globals.css";

const libre = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Стиліст Надя Новікова",
  description: "Стиліст Надя Новікова, допомагаю виглядати дорого за недорого.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk" className={`${libre.className}`}>
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
