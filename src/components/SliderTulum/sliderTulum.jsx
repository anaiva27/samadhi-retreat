import "./sliderTulum.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";

const imagesTulum = [
	{ id: 1, src: "/tulum/Sunrise-92.JPG", alt: "", position: "center" },
	{ id: 2, src: "/tulum/IMG_9335.JPG", alt: "", position: "center" },
	{ id: 3, src: "/tulum/hero-t1.JPG", alt: "", position: "center" },
	{ id: 4, src: "/tulum/1K3A8082.JPG", alt: "", position: "center" },
];

const imagesPeru = [
	{ id: 1, src: "/peru/IMG_3902.JPG", alt: "", position: "center" },
	{ id: 2, src: "/peru/IMG_3823.JPG", alt: "", position: "center" },
	{ id: 3, src: "/peru/IMG_3868.JPG", alt: "", position: "center" },
	{ id: 4, src: "/peru/img12.jpeg", alt: "", position: "center" },
];

const imagesGuatemala = [
	{ id: 1, src: "/tulum/Sunrise-92.JPG", alt: "", position: "center" },
	{ id: 2, src: "/tulum/IMG_9335.JPG", alt: "", position: "center" },
	{ id: 3, src: "/tulum/hero-t1.JPG", alt: "", position: "center" },
	{ id: 4, src: "/tulum/1K3A8082.JPG", alt: "", position: "center" },
];

export function SliderTulum({ location }) {
	const IMAGES_BY_LOCATION = {
		Peru: imagesPeru,
		Tulum: imagesTulum,
		Guatemala: imagesGuatemala,
	};
	const images = IMAGES_BY_LOCATION[location] ?? imagesGuatemala;

	return (
		<Swiper
			modules={[Autoplay, Navigation, EffectFade]}
			loop={true}
			speed={2000}
			effect={"fade"}
			fadeEffect={{
				mode: "cross-fade",
			}}
			navigation={false}
			autoplay={{
				delay: 4000,
				disableOnInteraction: false,
				waitForTransition: true,
			}}
			//		slidesPerView={"auto"}
			// pagination={{ clickable: true }}
			className="mySwiperTulum"
			onPaginationUpdate={() => {}}
		>
			{images.map((img) => (
				<SwiperSlide
					className="tulum-slider"
					key={img.id}
				>
					<div
						className="tulum-slider-img-bg"
						style={{
							backgroundImage: `url(${img.src})`,
							backgroundPosition: img.position,
						}}
					/>
				</SwiperSlide>
			))}
		</Swiper>
	);
}
