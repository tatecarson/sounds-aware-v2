import './NearbySoundwalks.css'
// Import Swiper styles
import 'swiper/swiper.scss';
import 'swiper/components/scrollbar/scrollbar.scss';

import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore, { Scrollbar } from 'swiper';

import { ILocation } from '../types/app';
import MapDetails from './MapDetails';
import appContext from "../services/appContext";
import { getDistance } from 'geolib';

// install Swiper components
SwiperCore.use([Scrollbar]);

interface NearbySoundwalksProps {
    name: string;
    location: ILocation | void;
}

// TODO: limit amount show up if it becomes an issue 
const NearbySoundwalks: React.FC<NearbySoundwalksProps> = ({ name, location }) => {
    const { state } = React.useContext(appContext);
    const { soundwalks, user: { did3 } } = state;
    const [locationState, setLocationState] = useState(location);

    const slides: JSX.Element[] = [];

    useEffect(() => {
        if (location) {
            setLocationState({ lat: location.lat, lng: location.lng })
        }
    }, [location])

    const otherUsersWalks = soundwalks.filter(soundwalk => soundwalk.author !== did3)
    console.log("🚀 ~ file: NearbySoundwalks.tsx ~ line 39 ~ otherUsersWalks", otherUsersWalks)

    if (locationState) {
        // showing even ones youmade because it didn't work
        soundwalks.map(soundwalks => soundwalks.message.mapCenter)
            .forEach((mapCenter, index: number) => {
                const distance = getDistance({ latitude: locationState.lat, longitude: locationState.lng }, { latitude: mapCenter![0], longitude: mapCenter![1] })

                console.log(`distance: ${distance} between [ ${locationState.lat}, ${locationState.lng} ] and [${mapCenter![0]}, ${mapCenter![1]}]`)

                // Filter distances under 100 meters 
                if (distance <= 100) {
                    slides.push(
                        // TODO: add lazyloading to this with react-lazyload when you have more elements
                        <SwiperSlide key={`slide-${index}`}>
                            <MapDetails zoom={12} mapCenter={mapCenter} username={soundwalks[index].author} name={soundwalks[index].message.name}></MapDetails>
                        </SwiperSlide>
                    )
                }
            })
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
