// map thumbnail plus username of soundwalk creator 

import React from 'react';
import { IonCard, IonCardContent } from '@ionic/react'
import ReactMapboxGl from 'react-mapbox-gl';
import Username from './Username'

interface ContainerProps {
    zoom: number;
    // details: string;
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: false
});

const MapDetails: React.FC<ContainerProps> = ({ zoom }) => {


    return (
        <>
            <IonCard button={true} routerLink="/play">
                <Map
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[zoom]}
                    center={[-91.163, 30.414]}
                    containerStyle={{
                        height: "40vh",
                        width: "92.5vw" // had to do this to get it to line up with maps above 
                    }}
                >
                </Map>
                <IonCardContent>
                    <Username name="Brianna" details="@Brie"></Username>
                </IonCardContent>
            </IonCard>
        </>
    );
};

export default MapDetails;
