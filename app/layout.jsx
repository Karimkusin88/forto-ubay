import "./globals.css";
import { Inter_Tight } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const interTight = Inter_Tight({
	subsets: ["latin"],
	weight: ["300", "400", "600", "800"],
	display: "swap",
});

export const metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://forto-ubay.vercel.app"),
	title: "Ubay Rahmat Hidayat",
	description:
		"Ubay Rahmat Hidayat membangun ruang, kampung, dan produk digital dari Garut, Jawa Barat.",
	author: "Ubay Rahmat Hidayat",
	openGraph: {
		title: "Ubay Rahmat Hidayat",
		description: "Membangun ruang, kampung, dan produk digital.",
		type: "website",
		locale: "id_ID",
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang="id">
			<body className={interTight.className}>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
