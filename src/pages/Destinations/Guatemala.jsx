import React from "react";
import "./Destinations.css";

import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";
import StarSm from "../../components/Star/StarSm";
import Spotify from "../../components/SpotifyPlaylist/Spotify";
import { useMediaQuery } from "../../helpers/useMediaQuery";
import { SliderTulum } from "../../components/SliderTulum/sliderTulum";
import Masonry from "../../components/Masonry/Masonry";

const Guatemala = () => {
	const isMobile = useMediaQuery();
	return (
		<ReactLenis root>
			<div className="page destinations">
				{/* <section className="destinations-hero">
					<div className="destinations-hero-wrapper">
						<div className="destinations-hero-content">
							<div className="tulum-hero-content">
								<AnimatedCopy
									tag="p"
									animateOnScroll={false}
									delay={0.7}
									className="primary sm"
								>
									<span
										style={{
											fontWeight: 600,
											letterSpacing: 1,
										}}
									>
										June 26 - July 3, 2028. Sacred Valley, Peru.
									</span>
								</AnimatedCopy>

								<br />
								{isMobile ? (
									<>
										<AnimatedCopy
											tag="h2"
											animateOnScroll={false}
											delay={1.2}
										>
											Reconnect. Recharge.
										</AnimatedCopy>

										<AnimatedCopy
											tag="h2"
											animateOnScroll={false}
											delay={1.4}
										>
											Rediscover.
										</AnimatedCopy>
										<AnimatedCopy
											tag="p"
											animateOnScroll={false}
											delay={1.6}
											className="secondary md"
										>
											<span
												style={{ margin: "20px 0 30px 0", maxWidth: "650px" }}
											>
												Where meaningful connection meets adventure, in the
												heart of Peru's natural beauty.
											</span>
										</AnimatedCopy>
										<AnimatedCopy
											tag="p"
											animateOnScroll={false}
											delay={1.8}
											className="primary sm hero-sm-padding"
										>
											You deserve this. <br />
											Remember, you are{" "}
											<span
												style={{
													fontFamily: "Zapfino",
													textTransform: "none",
													fontSize: "1.3rem",
													marginRight: "6px",
													fontWeight: 600,
													lineHeight: "300%",
													marginBottom: 20,
												}}
											>
												magic!{" "}
											</span>{" "}
										</AnimatedCopy>
										<button
											style={{ margin: "15px auto 20px 0" }}
											className="primary-button"
											onClick={() =>
												window.open(
													"https://buy.stripe.com/aFaaEW41a07s69abZQ2wU17",
													"_blank",
													"noopener,noreferrer",
												)
											}
										>
											Place your deposit
										</button>
									</>
								) : (
									<>
										<AnimatedCopy
											tag="h2"
											animateOnScroll={false}
											delay={1.2}
										>
											Reconnect. Recharge.
										</AnimatedCopy>

										<AnimatedCopy
											tag="h2"
											animateOnScroll={false}
											delay={1.4}
										>
											Rediscover.
										</AnimatedCopy>
										<AnimatedCopy
											tag="p"
											animateOnScroll={false}
											delay={1.6}
											className="secondary md"
										>
											<span
												style={{ margin: "20px 0 0px 0", maxWidth: "650px" }}
											>
												Where meaningful connection meets adventure, in the
												heart of Peru's natural beauty.
											</span>
										</AnimatedCopy>
										<AnimatedCopy
											tag="p"
											animateOnScroll={false}
											delay={1.8}
											className="primary sm hero-sm-padding"
										>
											You deserve this. Remember, you are{" "}
											<span
												style={{
													fontFamily: "Zapfino",
													textTransform: "none",
													fontSize: "1.7rem",
													marginRight: "6px",
													fontWeight: 600,
													lineHeight: "300%",
												}}
											>
												magic!{" "}
											</span>{" "}
										</AnimatedCopy>
										<button
											style={{ margin: "15px auto 20px 0" }}
											className="primary-button"
											onClick={() =>
												window.open(
													"https://buy.stripe.com/aFaaEW41a07s69abZQ2wU17",
													"_blank",
													"noopener,noreferrer",
												)
											}
										>
											Place your deposit
										</button>
									</>
								)}

							</div>
						</div>

						<div className="destinations-hero-slider">
							<SliderTulum location="Peru" />
						</div>
					</div>
				</section> */}

				<div className="padding-wrapper">
					<section className="guatemala-header">
						<h3>Guatemala's fire {isMobile && <br />}is calling you.</h3>
						<br />
						<p className="center-text headline">
							Purified by fire, {isMobile && <br />}guided by the Sistarhood.
						</p>
						<br />
					</section>

					<section className="masonry">
						<Masonry location="Guatemala" />
					</section>

					<section className="conclusion-section">
						<h3 className="center-text headline center">
							"When women gather in circle, magic happens—not the trick kind,
							but the healing kind." <br />
							<span className="quote-tulum"> - Toko-pa Turner</span>
						</h3>
					</section>

					<section className="tulum-testimonials">
						<div className="tulum-testimonials-content">
							<div className="video-frame">
								<iframe
									src="https://www.youtube.com/embed/oEGtR05qtXQ"
									title="YouTube video player"
									frameBorder="0"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									referrerPolicy="strict-origin-when-cross-origin"
									allowFullScreen
								></iframe>
							</div>
							<div className="video-frame">
								<iframe
									src="https://www.youtube.com/embed/CwynTq_OCk0"
									title="YouTube video player"
									frameBorder="0"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									referrerPolicy="strict-origin-when-cross-origin"
									allowFullScreen
								></iframe>
							</div>
							<div className="video-frame">
								<iframe
									src="https://www.youtube.com/embed/K1ot45cWUGQ"
									title="YouTube video player"
									frameBorder="0"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									referrerPolicy="strict-origin-when-cross-origin"
									allowFullScreen
								></iframe>
							</div>
						</div>
					</section>

					<div className="page destinations-spotify">
						<Spotify />
					</div>
					{/* <ContactForm /> */}
				</div>

				<Footer />
			</div>
		</ReactLenis>
	);
};

export default Transition(Guatemala);
