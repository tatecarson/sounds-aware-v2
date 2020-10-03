import React from 'react';
import SwiperCore, { Navigation, Pagination, Scrollbar, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';

import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';

// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/scrollbar/scrollbar.scss';
import MapDetails from './MapDetails';

// install Swiper components
SwiperCore.use([Navigation, Pagination, Scrollbar, A11y]);

interface ContainerProps {
    name: string;
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: false
});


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
                    spaceBetween={50}
                    scrollbar={{ hide: true, draggable: false }}
                    onSwiper={(swiper) => console.log(swiper)}
                    onSlideChange={() => console.log('slide change')}
                >
                    {slides}
                </Swiper>
            </div>
        </>
    );
};

export default NearbySoundwalks;
