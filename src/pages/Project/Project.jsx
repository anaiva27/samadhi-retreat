import workList from "../../data/workList";
import "./Project.css";
import { Link } from "react-router-dom";
import Reviews from "../../components/Reviews/Reviews";
import ParallaxImage from "../../components/ParallaxImage/ParallaxImage";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";

const Project = () => {
	const workItems = Array.isArray(workList) ? workList : [];

	return (
		<ReactLenis root>
			<div className="page project">
				<section className="project-header">
					<AnimatedCopy
						tag="h2"
						delay={1}
					>
						What shifted for the women who joined us.
					</AnimatedCopy>
					<AnimatedCopy
						delay={1}
						animateOnScroll={false}
						className="primary sm"
					>
						What they felt. What they found.
					</AnimatedCopy>
				</section>
				<div className="home-work-list">
					{workItems.map((work) => (
						<div
							key={work.id}
							className="home-work-item"
						>
							<p className="primary sm">{work.date}</p>
							<h3>{work.title}</h3>
							{work.quote && <p className="primary sm">{work.quote}</p>}

							<div className="work-item-img">
								<iframe
									// width="560"
									// height="315"
									src={work.video}
									title="YouTube video player"
									frameBorder="0"
									allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture;"
									referrerPolicy="strict-origin-when-cross-origin"
									allowFullScreen
								></iframe>
							</div>
							<h4>{work.category}</h4>
						</div>
					))}
				</div>
				<Reviews />
			</div>
		</ReactLenis>
	);
};

export default Transition(Project);
