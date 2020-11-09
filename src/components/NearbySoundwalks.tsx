import React from 'react';
import SwiperCore, { Scrollbar, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import appContext from "../services/appContext";
import { AppContext, AppState } from '../types/app'
import MapDetails from './MapDetails';
import './NearbySoundwalks.css'

// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/scrollbar/scrollbar.scss';
import { any } from 'prop-types';


// install Swiper components
SwiperCore.use([Scrollbar, A11y]);

interface ContainerProps {
    name: string;
}

const NearbySoundwalks: React.FC<ContainerProps> = ({ name }) => {
    const { state, dispatch } = React.useContext(appContext);
    const { soundwalks, user: { did3, selectedSoundwalk } } = state;

    const slides: JSX.Element[] = [];

    // TODO: only show soundwalks that the current user didn't make 
    // TODO: add name to the soundwalk playing screen when clicked on 

    // FIXME: broke this somehow OOPS
    soundwalks.map((soundwalks: any) => soundwalks.message.mapCenter)
        .forEach((mapCenter: [number, number], index: any) => {
            const randZoom = Math.random() * 15

            slides.push(
                <SwiperSlide key={`slide-${index}`}>
                    {/* TODO: get the username from the did3 somehow */}
                    <MapDetails zoom={randZoom} mapCenter={mapCenter} username={soundwalks[index].author} name={soundwalks[index].message.name}></MapDetails>
                </SwiperSlide>
            )
        })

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
