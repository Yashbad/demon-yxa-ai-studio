
import "./globals.css";

export const metadata = {
  title: "DEMONYXA AI STUDIO",
  description: "Create cinematic AI videos with next-generation open models."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
