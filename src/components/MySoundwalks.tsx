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

    const handleSelectSoundwalk = async (soundwalkName: string) => {
        try {
            await selectSoundwalk({ state, dispatch })(soundwalkName)

            // run this to get rid of sample sounwalks
            // getData().then((data: any) => {
            //     console.log("data: ", data)
            //     // thread.deletePost(data)
            // })
        } catch (error) {
            console.error(error)
        }
    }

    const mySoundwalks = soundwalks.filter(item => item.author === did3)
        .map(item => item.message)
        .map(item => item.name)

    console.log("🚀 ~ file: MySoundwalks.tsx ~ line 48 ~ mySoundwalks", mySoundwalks)
    return (
        <>
            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>
                    <IonRadioGroup value={selected} onIonChange={e => setSelected(e.detail.value)}>
                        {mySoundwalks.map((item, index: number) =>
                            <IonItem key={index}>
                                <IonLabel>{item}</IonLabel>
                                <IonRadio value={item} />
                            </IonItem>
                        )}
                    </IonRadioGroup>
                </IonList>

                <div className="location-background">
                    <IonButton expand="block" onClick={() => {
                        handleSelectSoundwalk(selected).then(() => {
                            onDismissModal();
                        });
                    }}>Select Soundwalk</IonButton>
                    <IonButton fill="clear" size="large" onClick={onDismissModal} routerLink="/new-soundwalk" >
                        <IonIcon icon={addCircleOutline} slot="icon-only"></IonIcon>
                    </IonButton>
                </div>
            </IonContent>
        </>
    );
};

export default MySoundwalks;
