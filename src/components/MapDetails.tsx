// map thumbnail plus username of soundwalk creator 

import React, { SyntheticEvent } from 'react';
import { useHistory } from "react-router-dom";
import appContext from "../services/appContext";
import { selectSoundwalk } from '../services/walkActions'

import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react'
import Username from './Username'
import clamp from '../utils/math';
import { MapCenter, SelectedSoundwalk, ThreadObject } from '../types/app';

interface ContainerProps {
    zoom: number;
    mapCenter: MapCenter | any;
    username: string;
    name: string;
}

const MapDetails: React.FC<ContainerProps> = ({ zoom, mapCenter, username, name }) => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();

    const { soundwalks } = state;

    const lng = mapCenter[0] < -85 ? clamp(mapCenter[0], -90, 90) : -90
    const lat = mapCenter[1] < -85 ? clamp(mapCenter[1], -90, 90) : 30


    const mapURL = `https://api.mapbox.com/styles/v1/mapbox/streets-v8/static/${lng},${lat},${zoom},0/300x200?access_token=pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg`

    // FIXME: this is causing weird stuff to happen in the create page even with everything in discover 
    // commented out 
    // How do I wait for this async to finish before going to the route?
    const handleSelectSoundwalk = async (soundwalkName: SelectedSoundwalk) => {
        try {
            console.log("🚀 ~ file: MapDetails.tsx ~ line 38 ~ handleSelectSoundwalk ~ soundwalkName", soundwalkName)

            // add the ID of the selected walk instead of the name y
            await selectSoundwalk({ state, dispatch })(soundwalkName)
        } catch (error) {
            console.error(error)
        }
    }

    const addDefaultSrc = (e: SyntheticEvent<HTMLImageElement, Event>) => {
        e.currentTarget.src = `https://api.mapbox.com/styles/v1/mapbox/streets-v8/static/${-90},${30},${zoom},0/300x200?access_token=pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg`
    }
    return (
        <>

            <IonCard button={true} onClick={() => {
                // NOTE: this is trying to fix the loading play before selectSoundwalk is done issue!
                // not sure if it has but its promising
                handleSelectSoundwalk(name).then(() => {
                    history.push('/play')
                })
            }}>
                {/* TODO: lazy load these images.. this is too slow */}
                {/* https://www.npmjs.com/package/react-lazyload */}
                <img src={mapURL} alt="this is a map" onError={addDefaultSrc} />
                <IonCardHeader>
                    <IonCardTitle>{name}</IonCardTitle>
                    <IonCardSubtitle>Card Subtitle</IonCardSubtitle>
                </IonCardHeader>
                <IonCardContent>
                    <Username name={username} details="@Brie"></Username>
                </IonCardContent>
            </IonCard>
        </>
    );
};

export default MapDetails;
