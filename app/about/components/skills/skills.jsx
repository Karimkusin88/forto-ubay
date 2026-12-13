"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CodepenIcon, WebhookIcon, ActivityIcon, MobileIcon } from "./icons"

const skillCategories = {
	construction: {
		title: "Construction & Interior",
		icon: CodepenIcon,
		description: "Pengerjaan fisik, renovasi, dan perancangan tata ruang",
		languages: [
			{ name: "Drywall Installation", highlight: true },
			{ name: "Interior Maintenance", highlight: true },
			{ name: "Space Planning", highlight: false },
			{ name: "Material Estimation", highlight: false },
		],
		tools: ["Power Tools", "Measuring Instruments", "Scaffolding"],
	},
	mep: {
		title: "MEP Engineering",
		icon: ActivityIcon,
		description: "Mechanical, Electrical, and Plumbing systems",
		languages: [
			{ name: "Electrical Wiring", highlight: true },
			{ name: "Circuit Troubleshooting", highlight: true },
			{ name: "Panel Installation", highlight: false },
			{ name: "Safety Compliance", highlight: true },
		],
		tools: ["Multimeter", "Wire Strippers", "Industrial Equipment"],
	},
	web: {
		title: "Web Development",
		icon: WebhookIcon,
		description: "Membangun antarmuka web yang modern dan responsif",
		languages: [
			{ name: "NextJS", highlight: true },
			{ name: "React", highlight: true },
			{ name: "JavaScript", highlight: false },
			{ name: "TailwindCSS", highlight: true },
			{ name: "HTML/CSS", highlight: false },
		],
		tools: ["Vercel", "Git", "GitHub", "Figma", "VS Code"],
	},
	web3: {
		title: "Web3 & Blockchain",
		icon: MobileIcon,
		description: "Integrasi DApps dan interaksi dengan Smart Contract",
		languages: [
			{ name: "Web3 Integration", highlight: true },
			{ name: "DEX Interfaces", highlight: true },
			{ name: "Staking Dashboards", highlight: true },
			{ name: "Ethers.js", highlight: false },
		],
		tools: ["MetaMask", "Blockchain Explorers", "RPC Nodes"],
	},
};

function SkillCard({ skill, isSelected, onClick }) {
	const Icon = skill.icon;

	return (
		<motion.div
			onClick={onClick}
			className={`relative cursor-pointer group p-6 rounded-2xl border transition-all duration-300 ${
				isSelected
					? "bg-gray-800/20 border-black border-2 shadow-lg"
					: "bg-gray-800/10 border-gray-300/20 hover:bg-gray-800/20 hover:border-gray-300/30"
			}`}
			whileHover={{ scale: 1.03 }}
			whileTap={{ scale: 0.97 }}
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}>
			{/* Glow effect - removed for selected state */}
			{!isSelected && (
				<div className="absolute inset-0 rounded-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-50 bg-gradient-to-r from-gray-400/20 to-gray-600/20 blur-xl" />
			)}

			<div className="relative z-10 flex flex-col items-center text-center space-y-4">
				<div
					className={`p-4 rounded-xl transition-all duration-300 ${
						isSelected ? "bg-gray-800/30" : "bg-gray-800/10 group-hover:bg-gray-800/20"
					}`}>
					<Icon className="w-8 h-8 text-[#161613]" />
				</div>
				<div>
					<h3 className="font-semibold text-[#161613] text-lg mb-2">
						{skill.title}
					</h3>
					<p className="text-gray-300 text-sm leading-relaxed">
						{skill.description}
					</p>
				</div>
			</div>
		</motion.div>
	);
}
const tagVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

function SkillDetails({ selectedSkill }) {
  if (!selectedSkill) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="mt-12 space-y-8"
    >
      {/* Languages & Frameworks Section */}
      <motion.div
        className="bg-gray-800/40 border border-gray-300/30 rounded-2xl p-8 shadow-sm"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-2xl font-semibold text-[#161613] mb-6 text-center">
          Technology Stack
        </h3>
        <motion.div
          key={selectedSkill.title}
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {selectedSkill.languages.map((skill) => (
            <motion.span
              key={skill.name}
              variants={tagVariants}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-default flex items-center gap-2
                ${
                  skill.highlight
                    ? "bg-black text-white shadow-md border-black scale-105 z-10 hover:shadow-lg"
                    : "bg-gradient-to-r from-gray-200/60 to-white/40 border border-gray-600/40 text-[#161613] hover:bg-gray-800/60"
                }`}
            >
              {skill.highlight && (
                <span className="text-yellow-400 text-[10px] animate-pulse">✦</span>
              )}
              {skill.name}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      {/* Tools Section */}
      <motion.div
        className="bg-gray-800/20 border border-gray-300/20 rounded-2xl p-8"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="text-xl font-medium text-[#6e6a5e] mb-6 text-center uppercase tracking-wider">
          Infrastructure & Tools
        </h3>
        <motion.div
          key={selectedSkill.title + "-tools"}
          className="flex flex-wrap justify-center gap-3"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } } }}
          initial="hidden"
          animate="show"
        >
          {selectedSkill.tools.map((tool) => (
            <motion.span
              key={tool}
              variants={tagVariants}
              className="px-4 py-1.5 bg-[#161613]/30 border border-gray-600/20 rounded-lg text-gray-300 text-xs font-medium"
            >
              {tool}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
	const [selectedCategory, setSelectedCategory] = useState("web");
	return (
		<div className="relative">
			<div className="mx-auto container px-6 py-20">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="text-center space-y-4 mb-16">
					<h2 className="text-5xl font-bold bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">
						Skills & Expertise
					</h2>
					<p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
						Explore my technical skills across different domains. Click on any
						category to see the specific technologies and tools I work with.
					</p>
				</motion.div>

				{/* Skill Categories Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
					{Object.entries(skillCategories).map(([key, skill], index) => (
						<motion.div
							key={key}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ delay: index * 0.1 }}>
							<SkillCard
								skill={skill}
								isSelected={selectedCategory === key}
								onClick={() => setSelectedCategory(key)}
							/>
						</motion.div>
					))}
				</div>

				{/* Skill Details */}
				<AnimatePresence mode="wait">
					<SkillDetails selectedSkill={skillCategories[selectedCategory]} />
				</AnimatePresence>
			</div>
		</div>
	);
}
