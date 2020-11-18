import React, { useState } from 'react';
import appContext from "../services/appContext";

import {
    IonButton, IonContent, IonList, IonItem, IonLabel, IonIcon, IonRadio,
    IonRadioGroup
} from '@ionic/react';


import { addCircleOutline } from 'ionicons/icons';
import { selectSoundwalk } from '../services/walkActions'

interface OwnProps {
    onDismissModal: () => void;
}

type SessionListFilterProps = OwnProps

const MySoundwalks: React.FC<SessionListFilterProps> = ({ onDismissModal }) => {
    const { state, dispatch } = React.useContext(appContext);
    const [selected, setSelected] = useState<string>('Lake');

    const { soundwalks, user: { did3 } } = state;

    // const {thread } = state; 
    // very useful for flushing out soundwalks list 
    // const anAsyncFunction = async (item: any) => {
    //     return thread.deletePost(item)
    // }

    // const ids = soundwalks.map((sw: any) => sw.postId)
    // const getData = async () => {
    //     return Promise.all(ids.map((item: any) => anAsyncFunction(item)))
    // }

    // FIXME: is this working? 
    const handleSelectSoundwalk = async (soundwalkName: any) => {
        try {
            const picked = soundwalks.filter((item: any) => item.message.name === soundwalkName.selected)
            console.log("picked", picked)

            // add the ID of the selected walk instead of the name 
            await selectSoundwalk({ state, dispatch })(picked[0].postId)

            // run this to get rid of sample sounwalks
            // getData().then((data: any) => {
            //     console.log("data: ", data)
            //     // thread.deletePost(data)
            // })
        } catch (error) {
            console.error(error)
        }
    }

    // filter out the walks that I added before, might be able to remove this later
    // FIXME: is this showing only my walks or other people's? 
    const mySoundwalks = soundwalks.filter((item: any) => item.author === did3)
        .map((item: any) => item.message)
        .filter((item: any) => typeof item == 'object')
        .map((item: any) => item.name)
        .filter((item: any) => typeof item !== "object")

    return (
        <>
            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>
                    <IonRadioGroup value={selected} onIonChange={e => setSelected(e.detail.value)}>
                        {mySoundwalks.map((item: any, index: number) =>
                            <IonItem key={index}>
                                <IonLabel>{item}</IonLabel>
                                <IonRadio value={item} />
                            </IonItem>
                        )}
                    </IonRadioGroup>
                </IonList>


                {/* TODO: add some top margin here */}
                <div className="location-background">
                    <IonButton expand="block" onClick={() => { onDismissModal(); handleSelectSoundwalk({ selected }) }}>Select Soundwalk</IonButton>
                    <IonButton fill="clear" size="large" onClick={onDismissModal} routerLink="/new-soundwalk" >
                        <IonIcon icon={addCircleOutline} slot="icon-only"></IonIcon>
                    </IonButton>
                </div>
            </IonContent>
        </>
    );
};

export default MySoundwalks;
