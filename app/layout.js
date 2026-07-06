import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ADAN Construction Services | Quality | Commitment | Safety",
  description:
    "ADAN Construction Services (ADANCO) — 20+ years of excellence in Civil, Mechanical, Electrical & Industrial Construction in Pakistan and Saudi Arabia. PEC Registered, serving ARAMCO, SWCC, SEPCO-III & more.",
  keywords:
    "construction Pakistan, construction Saudi Arabia, civil engineering Lahore, ADANCO, ADAN Construction, industrial construction, pipeline construction, overhead water tanks",
  openGraph: {
    title: "ADAN Construction Services | Premium Engineering & Construction",
    description:
      "Solution Through Professionalism. 20+ years of multinational construction excellence.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-dark text-text font-[var(--font-body)] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
