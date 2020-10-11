import React from 'react';
import SwiperCore, { Scrollbar, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import MapDetails from './MapDetails';
import './NearbySoundwalks.css'

// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/scrollbar/scrollbar.scss';


// install Swiper components
SwiperCore.use([Scrollbar, A11y]);

interface ContainerProps {
    name: string;
}

const NearbySoundwalks: React.FC<ContainerProps> = ({ name }) => {

    const slides: JSX.Element[] = [];

    for (let i = 0; i < 5; i++) {
        const randZoom = Math.random() * 15
        slides.push(
            <SwiperSlide key={`slide-${i}`}>
                <MapDetails zoom={randZoom}></MapDetails>
            </SwiperSlide>
        )
    }

    return (
        <>
            <div className="ion-padding">
                <h2>Nearby</h2>
                <Swiper
                    tag="section"
                    spaceBetween={0}
                    slidesPerView={'auto'}
                    freeMode={true}
                    scrollbar={{ hide: true, draggable: true }}
                >
                    {slides}
                </Swiper>
            </div>
        </>
    );
};

export default NearbySoundwalks;
