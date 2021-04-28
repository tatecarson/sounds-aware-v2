// map thumbnail plus username of soundwalk creator

import { IonCard, IonCardContent, IonCardHeader, IonCardTitle } from '@ionic/react'
import { MapCenter, SelectedSoundwalk } from '../types/app';
import React, { SyntheticEvent } from 'react';

import Username from './Username'
import appContext from "../services/appContext";
import { selectSoundwalk } from '../services/walkActions'
import { useHistory } from "react-router-dom";

interface ContainerProps {
    zoom: number;
    mapCenter: MapCenter | any;
    username: string;
    name: string;
}

const MapDetails: React.FC<ContainerProps> = ({ zoom, mapCenter, username, name }) => {
    const { state, dispatch } = React.useContext(appContext);
    const history = useHistory();

    // 350 w to fill up card on wider devices
    const mapURL = `https://api.mapbox.com/styles/v1/mapbox/streets-v8/static/${mapCenter[1]},${mapCenter[0]},${zoom},0/350x200?access_token=pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg`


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
           
                <img src={mapURL} alt="this is a map" onError={addDefaultSrc} />
                <IonCardHeader>
                    <IonCardTitle>{name}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                    <Username name={username} details="@Brie"></Username>
                </IonCardContent>
            </IonCard>
        </>
    );
};

export default MapDetails;
