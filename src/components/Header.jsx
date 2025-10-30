import { useState } from "react"
import { FiMenu, FiX } from "react-icons/fi"

const Header = ({ scrollToSection }) => {
	const [open, setOpen] = useState(false)

	return (
		<div className="px-4 sm:px-6 md:px-12 lg:px-16 py-4 w-full fixed top-0 z-50">
			<div className="relative flex items-center justify-between text-white bg-white/10 backdrop-blur-sm h-16 border rounded-xl shadow-lg p-4">
				<div onClick={() => scrollToSection("hero")}>
					{/* <h1 className="text-2xl font-bold">Mohit Kumar</h1> */}
					<img src="https://png.pngtree.com/template/20191111/ourmid/pngtree-mv-vm-letter-vector-logo-image_332121.jpg" alt="logo" className="w-12 h-12 rounded-xl mr-12" />
				</div>
				<nav className="hidden md:flex items-center justify-center gap-12 text-white text-sm font-semibold">
					<button onClick={() => scrollToSection("hero")} className="hover:text-yellow-200 hover:border-b gap-4">Home</button>
					<button onClick={() => scrollToSection("projects")} className="hover:text-yellow-200 hover:border-b gap-4">Projects</button>
					<button onClick={() => scrollToSection("about-me")} className="hover:text-yellow-200 hover:border-b gap-4">About Me</button>
				</nav>
				<button onClick={() => scrollToSection("contact")} className="hidden md:inline-block wiggle-effect text-black text-medium font-semibold bg-yellow-400 px-4 py-2 rounded-full hover:cursor-pointer shadow-lg">
					Get in Touch
				</button>
				<button
					className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/5"
					onClick={() => setOpen((v) => !v)}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
				>
					{open ? <FiX size={22} /> : <FiMenu size={22} />}
				</button>
				{open && (
					<div className="absolute left-4 right-4 top-full mt-3 bg-yellow-500 backdrop-blur-2xl border rounded-lg shadow-md p-4 flex flex-col gap-3 md:hidden z-40">
						<button onClick={() => scrollToSection("hero")} className="text-white px-2 py-2 rounded hover:bg-gray-100/30 hover:text-black">Home</button>
						<button onClick={() => scrollToSection("projects")} className="text-white px-2 py-2 rounded hover:bg-gray-100/30 hover:text-black">Projects</button>
						<button onClick={() => scrollToSection("about-me")} className="text-white px-2 py-2 rounded hover:bg-gray-100/30 hover:text-black">About Me</button>
						<button
							onClick={() => scrollToSection("contact")}
							className="mt-2 text-black bg-yellow-400 px-4 py-2 rounded-xl shadow-md"
						>
							Get in Touch
						</button>
					</div>
				)}
			</div>
		</div>
	)
}

export default Header
