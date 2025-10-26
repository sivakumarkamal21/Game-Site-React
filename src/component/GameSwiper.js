import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import "./gameSwiper.css";

import { EffectCoverflow, Navigation, Autoplay } from "swiper/modules";
import { act } from "react-dom/test-utils";
import GameSlide from "./GameSlide";

const GameSwiper = ({ games }) => {
  const [active, setActive] = useState(false);

  const handleTogglevid = () => {
    setActive(!active);
  };

  return (
    <Swiper
      effect={"coverflow"}
      grabCursor={true}
      navigation={true}
      loop={true}
      centeredSlides={true}
      slidesPerView={"auto"}
      coverflowEffect={{
        rotate: 45,
        stretch: 200,
        depth: 250,
        modifier: 1,
        slideShadows: true,
      }}
      //   autoplay={{
      //     delay: 2500,
      //     disableOnInteraction: false,
      //   }}
      modules={[EffectCoverflow, Navigation, Autoplay]}
      className="gameSwiper"
    >
      {games.map((game) => (
        <SwiperSlide key={game.id}>
          <GameSlide
            key={game.id}
            game={game}
            active={active}
            toggleVideo={handleTogglevid}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default GameSwiper;
