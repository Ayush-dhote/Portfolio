import "./globals.css";

export const metadata = {
  title: "Ayush Dhote — Full Stack Developer",
  description:
    "Ayush Dhote — Full Stack Developer with 3.5 years building end-to-end web apps with React, Next.js, TypeScript, Node.js, Prisma, and AWS.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#06060a",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
