import AboutMe from "./AboutMe"
import FAQ from "./FAQ"
import Footer from "./Footer"
import Header from "./Header"
import HeroSection from "./HeroSection"

const Layout = ({ scrollToSection }) => {
	return (
		<div className="bg-linear-to-r from-[#2A1502] to-[#0A0702]  min-h-screen min-w-screen overflow-hidden">
			<Header scrollToSection={scrollToSection} />
			<HeroSection scrollToSection={scrollToSection} />
			<AboutMe scrollToSection={scrollToSection} />
			<FAQ />
			<Footer />
		</div>
	)
}

export default Layout
