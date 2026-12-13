// IMPROVED Button component with premium accent styling
const Button = ({ children, variation, ...props }) => (
	<button
		{...props}
		className={`relative font-semibold rounded-full px-8 py-2.5 transition-all duration-300 ease-in-out overflow-hidden group ${
			variation === "primary"
				? "text-[#f6f4ef] [&_a]:text-[#f6f4ef]"
				: "border text-sm [&_a]:text-[#161613]"
		}`}
		style={
			variation === "primary"
				? {
						background: "#161613",
						boxShadow: "none",
					}
				: {
						borderColor: "rgba(22, 22, 19, 0.35)",
						color: "#161613",
						background: "transparent",
					}
		}
		onMouseEnter={(e) => {
			if (variation === "primary") {
				e.currentTarget.style.boxShadow = "0 6px 28px rgba(200, 230, 0, 0.55)";
				e.currentTarget.style.transform = "translateY(-1px)";
			} else {
				e.currentTarget.style.borderColor = "rgba(22, 22, 19, 0.7)";
				e.currentTarget.style.background = "rgba(200, 230, 0, 0.18)";
			}
		}}
		onMouseLeave={(e) => {
			if (variation === "primary") {
				e.currentTarget.style.boxShadow = "0 4px 20px rgba(200, 230, 0, 0.35)";
				e.currentTarget.style.transform = "translateY(0)";
			} else {
				e.currentTarget.style.borderColor = "rgba(22, 22, 19, 0.35)";
				e.currentTarget.style.background = "transparent";
			}
		}}>
		{/* Shimmer effect for primary button */}
		{variation === "primary" && (
			<span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none" />
		)}
		<span className="relative z-10">{children}</span>
	</button>
);

export default Button;
