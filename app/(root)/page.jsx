// Copyright (C) 2025 Ubay Bilyunazra
// This file is part of Ubays-porto-2-nextJs.
// Licensed under the GNU GPL v3.0. See LICENSE for details.

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FullPageWrapper, Section, useFullPage } from "@alvalens/react-fullpage-snap";

// components
import Button from "@/components/Button";
import Me from "@/public/image/ubay1.jpg";
import MeAbout from "@/public/image/ubay3.jpg";
import Setup from "@/public/image/projects/ubay_web/ciburial.png";
import ProjectAll from "@/public/image/projects/ubay_web/ciburial.png";
import Hr from "@/components/Hr";
// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faDiscord } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

function ScrollIndicator() {
	const { activeIndex } = useFullPage();
	const [dismissed, setDismissed] = useState(false);

	useEffect(() => {
		if (activeIndex !== 0) setDismissed(true);
	}, [activeIndex]);

	return (
		<AnimatePresence>
			{activeIndex === 0 && !dismissed && (
				<motion.div
					className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
					initial={false}
					animate={{ opacity: 1, transition: { duration: 0.6, delay: 1.2 } }}
					exit={{ opacity: 0, transition: { duration: 0.4 } }}>
					<span className="text-[10px] uppercase tracking-[4px] text-[#6e6a5e] font-medium">
						Scroll
					</span>
					<motion.div
						className="w-[1.5px] h-14 bg-gray-500 origin-top"
						animate={{
							scaleY: [0, 1, 1],
							opacity: [0, 1, 0],
						}}
						transition={{
							duration: 2,
							repeat: Infinity,
							ease: "easeInOut",
							times: [0, 0.5, 1],
						}}
					/>
				</motion.div>
			)}
		</AnimatePresence>
	);
}

const MyPage = () => {
	return (
		<FullPageWrapper>
			<Section>
				<div className="mx-auto w-[82%] max-w-screen-2xl grid grid-cols-1 md:grid-cols-3 gap-4 p-10 overflow-hidden">
					<motion.div
						className="col-span-2 flex flex-col justify-center items-center md:items-start text-center md:text-start"
						initial={false}
						animate={{ x: 0, opacity: 1 }}
						transition={{
							type: "spring",
						}}>
						<div className="block md:hidden col-span-1 mx-auto my-10">
							<div className="rounded-3xl h-96 w-72 overflow-hidden border border-black/10">
								<Image
									src={Me}
									width={500}
									height={500}
									className="w-full h-full object-cover"
									alt="Ubays"
									placeholder="blur"
								/>
							</div>
						</div>
						<motion.h3
							className="uppercase text-xl mb-3 font-normal text tracking-[.5rem] text-[#6e6a5e]"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Ubay Rahmat Hidayat
						</motion.h3>
						<motion.h1
							className="text-[#161613] text-4xl md:text-5xl lg:text-7xl font-bold my-2 md:my-5 max-w-4xl leading-tight"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							Digital & Real World Builder
						</motion.h1>
						<motion.p
							className="title text-md md:text-lg 2xl:text-xl mt-4 tracking-wide text-[#4a4942] leading-relaxed max-w-2xl"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.4,
								type: "spring",
							}}>
							Saya Ubay. Sehari-hari saya memimpin IYS Works, kontraktor interior di Jabodetabek dan Jawa Barat. Di luar itu saya membangun website dan produk digital, termasuk untuk kampung saya sendiri di Garut.
						</motion.p>
						<motion.div
							className="buttons flex flex-row justify-center items-center space-x-4 mt-10"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.5,
								type: "spring",
							}}>
							<Button variation="primary">
								<a
									href={"http://www.iys.works"}
									target="_blank"
									rel="noopener noreferrer"
									>
									Kunjungi IYS Works
								</a>
							</Button>
							<Button variation="secondary">
								<a href="#contact">Hubungi Saya</a>
							</Button>
						</motion.div>
					</motion.div>
					<motion.div
						className="hidden md:flex col-span-1 mx-auto justify-center items-center "
						initial={false}
						animate={{ x: 0, opacity: 1 }}
						transition={{
							delay: 0.7,
							type: "spring",
						}}>
						<div className="rounded-[2rem] overflow-hidden border border-black/10 h-[76vh] w-[27vw] max-w-md">
							<Image
								src={Me}
								width={400}
								height={550}
								placeholder="blur"
								alt="Ubays"
								className="w-full h-full object-cover"
							/>
						</div>
					</motion.div>
				</div>
			</Section>
			<Section>
				<div className="relative md:h-screen w-screen gap-4 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative rounded-[2rem] overflow-hidden border border-black/10 h-[400px] md:h-[78vh] w-[86vw] md:w-[36vw]"
							initial={false}
							animate={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={MeAbout}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Ubays"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto md:max-w-2xl md:left-[10%] top-[60%] md:top-[30%] col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 py-5">
						<motion.h1
							className="bg-[#ffffff] lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-[#161613] text-4xl md:text-6xl lg:text-7xl font-bold"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							Tentang Saya
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-lg md:text-xl mt-4 tracking-wide text-[#4a4942] leading-relaxed mb-5"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Saya mulai dari lapangan, lalu belajar membangun di dunia digital. Dua-duanya saya kerjakan dengan cara yang sama: teliti dan bertanggung jawab.
						</motion.p>
						<motion.div
							initial={false}
							animate={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/about">Baca Ceritanya</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</Section>
			<Section>
				<div className="relative md:h-screen w-screen gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative rounded-[2rem] overflow-hidden border border-black/10 h-[400px] md:h-[78vh] w-[86vw] md:w-[36vw]"
							initial={false}
							animate={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={ProjectAll}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Ubays Setup"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto md:max-w-2xl md:left-[10%] top-[60%] md:top-[30%] col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 py-5">
						<motion.h1
							className="bg-[#ffffff] lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-[#161613] text-4xl md:text-6xl lg:text-7xl font-bold"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							Proyek Saya
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-lg md:text-xl mt-4 tracking-wide text-[#4a4942] leading-relaxed mb-5"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Karya yang saya bangun sendiri, 
							<span className="bg-transparent md:bg-gray-800 bg-opacity-50 xl:bg-transparent">
								{" "}
								dari perusahaan interior sampai website kampung.
							</span>
						</motion.p>
						<motion.div
							initial={false}
							animate={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
							<Button variation="primary">
								<Link href="/projects">Lihat Proyek</Link>
							</Button>
						</motion.div>
					</div>
				</div>
			</Section>
			<Section>
				<div id="contact" className="relative md:h-screen w-screen  gap-4 p-10 flex justify-center items-center flex-col overflow-hidden">
					<div className="z-0 mb-48 md:mb-0  md:absolute md:top-1/2  md:right-[10%] md:-translate-y-1/2">
						<motion.div
							className="relative rounded-[2rem] overflow-hidden border border-black/10 h-[400px] md:h-[78vh] w-[86vw] md:w-[36vw]"
							initial={false}
							animate={{
								x: 0,
								opacity: 1,
								z: 0,
							}}
							transition={{
								delay: 0.5,
								type: "spring",
								stiffness: 100,
								damping: 20,
							}}>
							<Image
								src={Setup}
								fill
								sizes="(max-width: 768px) 80vw, 30vw"
								className="object-cover"
								alt="Ubays Setup"
								placeholder="blur"
							/>
						</motion.div>
					</div>
					<div className="z-10 w-full absolute md:w-auto md:max-w-3xl md:left-[10%] top-[60%] md:top-[30%] col-span-2 flex flex-col justify-center items-start md:items-start text-start px-10 overflow-hidden">
						<motion.h1
							className="bg-[#ffffff] lg:bg-transparent bg-opacity-50 px-3 md:px-0 text-[#161613] text-4xl md:text-6xl lg:text-7xl font-bold mb-3"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.1,
								type: "spring",
							}}>
							Mari Bekerja Sama
						</motion.h1>
						<Hr />
						<motion.p
							className="title text-lg md:text-xl mt-4 tracking-wide text-[#4a4942] leading-relaxed md:mb-5"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.2,
								type: "spring",
							}}>
							Punya ruang yang mau dibangun, atau produk digital yang mau dibuat?
							<span className="bg-transparent md:bg-gray-800 bg-opacity-50 xl:bg-transparent">
								Hubungi saya.
							</span>
						</motion.p>
						<motion.p
							className="title text-lg md:text-xl mt-2 tracking-wide text-[#4a4942] leading-relaxed mb-5"
							initial={false}
							animate={{ x: 0, opacity: 1 }}
							transition={{
								delay: 0.3,
								type: "spring",
							}}>
						<a href="mailto:ubayrahmat@iys.works?subject=Hello&body=Halo Ubay Rahmat Hidayat," className="text-accent hover:text-[#161613] transition-colors duration-300">
							ubayrahmat@iys.works
							</a>
						</motion.p>
						{/* icons */}
						<div className="flex justify-center items-center space-x-4">
							<motion.a
								href="mailto:ubayrahmat@iys.works?subject=Hello&body=Halo Ubay Rahmat Hidayat,"
								aria-label="Send email"
								className="flex justify-center items-center bg-[#161613] w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all ease-in-out duration-300"
								initial={false}
								animate={{ y: 0, opacity: 1 }}
								transition={{
									y: { delay: 0.1 },
									opacity: { delay: 0.2 },
								}}>
								<FontAwesomeIcon
									icon={faEnvelope}
									className="text-3xl"
								/>
							</motion.a>

							<motion.a
								href="https://github.com/Karimkusin88"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="GitHub profile"
								className="flex justify-center items-center bg-[#161613] w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all ease-in-out duration-300"
								initial={false}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									y: { delay: 0.2 },
									opacity: { delay: 0.3 },
								}}>
								<FontAwesomeIcon
									icon={faGithub}
									className="text-3xl"
								/>
							</motion.a>
							<motion.a
								href="https://www.linkedin.com/in/ubay-rahmat-hidayat-2b4b1431b"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="LinkedIn profile"
								className="flex justify-center items-center bg-[#161613] w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all ease-in-out duration-300"
								initial={false}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									y: { delay: 0.3 },
									opacity: { delay: 0.4 },
								}}>
								<FontAwesomeIcon
									icon={faLinkedin}
									className="text-3xl"
								/>
							</motion.a>
						</div>
					</div>
				</div>
			</Section>
			<ScrollIndicator />
		</FullPageWrapper>
	);
};

export default MyPage;
