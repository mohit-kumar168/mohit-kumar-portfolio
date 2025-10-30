import Layout from "./components/Layout"

const App = () => {
	const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setOpen(false);
    }
	return (
		<>
			<Layout scrollToSection={scrollToSection} />
		</>
	)
}

export default App
