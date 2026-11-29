import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Menu from "./components/Menu/Menu";

import Home from "./pages/Home/Home";
import Work from "./pages/Work/Work";
import Project from "./pages/Project/Project";
import About from "./pages/About/About";
import FAQ from "./pages/FAQ/FAQ";
import Blog from "./pages/Blog/Blog";
import Contact from "./pages/Contact/Contact";

import { AnimatePresence } from "framer-motion";
import Schedule from "./pages/Schedule/Schedule";
import Welcome from "./pages/Welcome/Welcome";
import Tulum from "./pages/Destinations/Tulum";
import Gallery from "./pages/Gallery/Gallery";
import Peru2026 from "./pages/Home/Peru-2026";
import Peru from "./pages/Destinations/Peru";
import Guatemala from "./pages/Destinations/Guatemala";

function ScrollToTop() {
	const { pathname } = useLocation();

	useEffect(() => {
		setTimeout(() => {
			window.scrollTo(0, 0);
		}, 1400);
	}, [pathname]);

	return null;
}

function App() {
	const location = useLocation();

	return (
		<>
			<ScrollToTop />
			<Menu />
			<AnimatePresence
				mode="wait"
				initial={false}
			>
				<Routes
					location={location}
					key={location.pathname}
				>
					<Route
						path="/"
						element={<Home />}
					/>
					<Route
						path="/about"
						element={<About />}
					/>
					<Route
						path="/contact"
						element={<Contact />}
					/>
					<Route
						path="/faq"
						element={<FAQ />}
					/>
					<Route
						path="/welcome"
						element={<Welcome />}
					/>
					<Route
						path="/blog"
						element={<Blog />}
					/>
					<Route
						path="/work"
						element={<Work />}
					/>
					<Route
						path="/gallery"
						element={<Gallery />}
					/>
					<Route
						path="/testimonials"
						element={<Project />}
					/>
					<Route
						path="/schedule"
						element={<Schedule />}
					/>
					<Route
						path="/tulum"
						element={<Tulum />}
					/>
					<Route
						path="/guatemala"
						element={<Guatemala />}
					/>
					<Route
						path="/peru"
						element={<Peru />}
					/>
					<Route
						path="/peru-2026"
						element={<Peru2026 />}
					/>
				</Routes>
			</AnimatePresence>
		</>
	);
}

export default App;
