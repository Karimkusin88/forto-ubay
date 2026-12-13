import Footer from "@/components/Footer";

export const metadata = {
  title: "About | Ubays",
  description:
    "Ubay Rahmat Hidayat memimpin IYS Works, kontraktor interior di Jabodetabek dan Jawa Barat, dan membangun website serta produk digital.",
};
export default function Layout({ children }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
