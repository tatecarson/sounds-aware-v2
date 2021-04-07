// All Soundwalks

import React, { useEffect, useState } from 'react';

import { ILocation } from '../types/app';
import LazyLoad from 'react-lazyload';
import MapDetails from './MapDetails'
import appContext from "../services/appContext";
import { getDistance } from 'geolib';

interface NearbySoundwalksProps {
    name: string;
    location: ILocation | void;
}

const AllSoundwalks: React.FC<NearbySoundwalksProps> = ({ name, location }) => {
    const { state } = React.useContext(appContext);
    const { soundwalks, user: { did3 } } = state;
    const [locationState, setLocationState] = useState(location);


    const maps: JSX.Element[] = []

    useEffect(() => {
        if (location) {
            setLocationState({ lat: location.lat, lng: location.lng })
        }
    }, [location])

    const otherUsersWalks = soundwalks.filter(soundwalk => soundwalk.author !== did3)

    if (locationState) {
        // showing even ones youmade because it didn't work
        soundwalks.map(soundwalks => soundwalks.message.mapCenter)
            .forEach((mapCenter, index: number) => {
                const distance = getDistance({ latitude: locationState.lat, longitude: locationState.lng }, { latitude: mapCenter![0], longitude: mapCenter![1] })

                console.log(`distance: ${distance} between [ ${locationState.lat}, ${locationState.lng} ] and [${mapCenter![0]}, ${mapCenter![1]}]`)

                // Filter distances under 100 meters 
                if (distance > 100) {
                    maps.push(
                        // TODO: not sure if this is working yet, need to add more elements
                        <LazyLoad key={`map-${index}`}>
                            <MapDetails zoom={12} mapCenter={mapCenter} username={soundwalks[index].author} name={soundwalks[index].message.name}></MapDetails>
                        </LazyLoad>
                    )
                }
            })
    }
    return (
        <>
            <div className="ion-padding">
                <h2>Browse All</h2>
                {maps}
            {/* // TODO: show more when scrolling bellow viewport */}

            </div>
        </>
    );
};

export default AllSoundwalks;
