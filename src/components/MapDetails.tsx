// map thumbnail plus username of soundwalk creator 

import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react'
import ReactMapboxGl from 'react-mapbox-gl';
import ProfileHover from 'profile-hover'
import Username from './Username'

interface ContainerProps {
    zoom: number;
    mapCenter: [number, number];
    username: string;
    name: string;
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: false
});

// TODO: actually use each center point and name from the soundwalks array here!
const MapDetails: React.FC<ContainerProps> = ({ zoom, mapCenter, username, name }) => {
    return (
        <>
            <IonCard button={true} routerLink="/play">
                <Map
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[zoom]}
                    center={mapCenter}
                    containerStyle={{
                        height: "40vh",
                        width: "92.5vw" // had to do this to get it to line up with maps above 
                    }}
                >
                </Map>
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
