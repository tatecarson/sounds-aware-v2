import React from 'react';
import SwiperCore, { Scrollbar } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import appContext from "../services/appContext";
import MapDetails from './MapDetails';
import './NearbySoundwalks.css'

// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/scrollbar/scrollbar.scss';

// install Swiper components
SwiperCore.use([Scrollbar]);

interface ContainerProps {
    name: string;
}

const NearbySoundwalks: React.FC<ContainerProps> = ({ name }) => {
    const { state } = React.useContext(appContext);
    const { soundwalks, user: { did3 } } = state;

    const slides: JSX.Element[] = [];

    // TODO: add name to the soundwalk playing screen when clicked on 
    const otherUsersWalks = soundwalks.filter((soundwalk: any) => soundwalk.author !== did3)
    console.log("otherUsersWalks", otherUsersWalks)

    otherUsersWalks.map((soundwalks: any) => soundwalks.message.mapCenter)
        .forEach((mapCenter: [number, number], index: any) => {
            const randZoom = Math.random() * 15

            slides.push(
                <SwiperSlide key={`slide-${index}`}>
                    {/* TODO: get this to display the correct soundwalk when picked from discover page */}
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
