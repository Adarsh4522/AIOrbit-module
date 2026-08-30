import "./globals.css";

export const metadata = {
  title: "AIORBIT — The Home of Everything AI",
  description:
    "Discover the tools, companies, and technologies shaping the global AI ecosystem.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page">
          <div className="topline" />
          {children}
        </div>
      </body>
    </html>
  );
}
