// All Soundwalks 

import React from 'react';
import { IonButton } from '@ionic/react';

import MapDetails from './MapDetails'

interface ContainerProps {
    name: string;
}

const AllSoundwalks: React.FC<ContainerProps> = ({ name }) => {


    const maps: JSX.Element[] = []

    // TODO: Add all soundwalks here, also lazy load 
    // figure out a way that makes sense to order them
    for (let i = 0; i < 5; i++) {
        const randZoom = Math.random() * 15
        maps.push(<MapDetails zoom={randZoom} mapCenter={[29.951065, -90.071533]} username={'Suppp'} name={"Lake"} key={`map+${i}`}></MapDetails>)
    }
    return (
        <>
            <div className="ion-padding">
                <h2>Browse All</h2>
                {maps}
                <IonButton expand="block" fill="outline">See More</IonButton>
            </div>
        </>
    );
};

export default AllSoundwalks;
