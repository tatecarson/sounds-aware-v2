// map thumbnail plus username of soundwalk creator 

import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react'
import Username from './Username'
import clamp from '../utils/math';

interface ContainerProps {
    zoom: number;
    mapCenter: [number, number];
    username: string;
    name: string;
}


const MapDetails: React.FC<ContainerProps> = ({ zoom, mapCenter, username, name }) => {
    const lng = clamp(mapCenter[0], -90, 90)
    const lat = clamp(mapCenter[1], -90, 90)
    const mapURL = `https://api.mapbox.com/styles/v1/mapbox/streets-v8/static/${lng},${lat},${zoom},0/300x200?access_token=pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg`

    return (
        <>
            <IonCard button={true} routerLink="/play">
                {/* TODO: lazy load these images.. this is too slow */}
                {/* https://www.npmjs.com/package/react-lazyload */}
                <img src={mapURL} alt="this is a map" />
                <IonCardHeader>
                    <IonCardTitle>{name}</IonCardTitle>
                    <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
                </IonCardHeader>
                <IonCardContent>
                    {/* <ProfileHover address={username}></ProfileHover> */}

                    <Username name={username} details="@Brie"></Username>
                </IonCardContent>
            </IonCard>
        </>
    );
};

export default MapDetails;
