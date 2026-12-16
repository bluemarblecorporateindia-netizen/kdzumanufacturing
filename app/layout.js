
import "./globals.css";

export const metadata = {
  title: "KDZU Manufacturing | Corrugated Packaging Solutions",
  description:
    "KDZU Manufacturing Pvt. Ltd. - Corrugated Box Manufacturing and Packaging Solutions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
