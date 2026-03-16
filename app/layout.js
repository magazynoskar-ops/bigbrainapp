import "./globals.css";

export const metadata = {
  title: "EasySchool Quiz",
  description: "Quizy i materiały powtórzeniowe"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
