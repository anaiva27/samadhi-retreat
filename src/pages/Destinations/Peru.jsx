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

const Peru = () => {
	const isMobile = useMediaQuery();
	return (
		<ReactLenis root>
			<div className="page destinations">
				<section className="destinations-hero">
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

								{/* <p className="secondary sm mobile-text-center">
									Payment plans available from Klarna, Affirm and Afterpay.
								</p> */}
							</div>
						</div>

						<div className="destinations-hero-slider">
							<SliderTulum location="Peru" />
						</div>
					</div>
				</section>

				<div className="padding-wrapper">
					<section className="tulum-header">
						<h3>Enjoy our select ceremonies and experiences.</h3>
						<br />
						<p className="center-text headline">
							Seven days of sisterhood and daily movement in the Andes,
							including a magical day at Machu Picchu.
						</p>
						<br />
					</section>

					<section className="tulum-included">
						<div className="tulum-included-content ">
							<div className="tulum-host-text">
								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>What's Included:</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm /> 7 nights: 5 at Samadhi retreat center, 1 in
											Ollantaytambo, and 1 in Cusco
											<br />
											<StarSm /> 3 daily nourishing organic meals (breakfast
											only on days outside the retreat center)
											<br />
											<StarSm /> Daily yoga, mobility, meditation, and
											journaling
											<br />
											<StarSm /> Shuttle from Cusco airport and to all retreat
											destinations
											<br />
											<StarSm /> Machu Picchu entrance ticket
											<br />
											<StarSm /> Train ticket to Machu Picchu and back to Cusco
											<br />
											<StarSm /> Zoom prep call
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div>
							<div className="tulum-host-text-sm">
								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>Also Included:</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm /> Temazcal ceremony to release and renew your
											spirit
											<br />
											<StarSm /> Cacao ceremony and ecstatic dance to awaken joy
											within
											<br />
											<StarSm /> Stunning hike along the lagoon
											<br />
											<StarSm /> Bonfire circle for heartfelt sharing and
											connection
											<br />
											<StarSm /> Goddess photoshoot to remember you are a queen
											<br />
											<StarSm /> Mandala creation to express your inner artist
											<br />
											<StarSm /> Personalized gift bag to honor your journey
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div>
						</div>
					</section>

					<section className="tulum-header">
						<h3>Pachamama welcomes {isMobile && <br />}you home.</h3>
						<br />
						<p className="center-text headline">
							Held by Mother Earth, {isMobile && <br />}guided by the
							Sistarhood.
						</p>
						<br />
					</section>

					<section className="masonry">
						<Masonry location="Peru" />
					</section>

					<section className="tulum-pricing-section">
						<div className="tulum-pricing-content ">
							<div className="tulum-host-text">
								<h4 className="price-headline">Retreat Investment</h4>

								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>$4,444 USD / Per Person</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm /> June 26th - July 1st - Retreat center
											<br />
											<StarSm /> July 2nd - Ollantaytambo
											<br />
											<StarSm /> July 3rd - Cuzco
											<br />
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div>
							<div className="tulum-host-text-sm">
								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>travel Information</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm /> Fly into Cusco Airport (CUZ)
											<br />
											<StarSm /> Retreat transportation will pick you up and
											take you to the villa.
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div>
						</div>
					</section>

					<section className="sticky-work-header">
						<button
							style={{ margin: "auto" }}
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
						<br />
						<p className="secondary sm">
							Payment plans available from Klarna, Affirm and Afterpay.
						</p>
					</section>

					{/* schedule */}

					<section className="tulum-pricing-section">
						<div className="peru-not-included-content">
							<div className="tulum-host-text">
								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>Not Included</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm /> Airplane Tickets <br />
											<StarSm /> Health insurance (if desired, highly
											recommended) <br />
											<StarSm /> Bodywork services <br />
											<StarSm /> Tips for retreat’s staff <br />
											<StarSm /> Lunch and dinner for the last two days <br />
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div>
							{/* <div className="tulum-host-text-sm">
								<div className="schedule-list-row">
									<div className="line-vertical"></div>
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
									<div className="schedule-list-col">
										<h5>TRAVEL INFORMATION</h5>
									</div>
									<div className="schedule-list-col">
										<p className="primary sm">
											<StarSm />
											Fly into Cusco Airport (CUZ)
											<br />
											<StarSm /> Retreat transportation will pick you up and
											take you to the villa.
										</p>
									</div>
								</div>
								<div className="schedule-list-row">
									<img
										src="/home/star1.png"
										alt=""
										style={{
											display: "inline",
											width: 50,
											height: 60,
											marginRight: "auto",
										}}
									/>
								</div>
							</div> */}
						</div>
					</section>

					<section className="conclusion-section">
						<h3 className="center-text headline center">
							"When women gather in circle, magic happens—not the trick kind,
							but the healing kind." <br />
							<span className="quote-tulum"> - Toko-pa Turner</span>
						</h3>
						<div className="button-wrapper">
							<button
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

							<p className="secondary sm text-center">
								Payment plans available from Klarna, Affirm and Afterpay.
							</p>
						</div>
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

export default Transition(Peru);
