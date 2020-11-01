import React, { useState } from 'react';
import appContext from "../services/appContext";

import { IonButton, IonContent, IonList, IonItem, IonLabel, IonIcon, IonRadio, IonRadioGroup, IonListHeader, IonItemDivider } from '@ionic/react';
import { addCircleOutline } from 'ionicons/icons';
import { selectSoundwalk } from '../services/walkActions'

interface OwnProps {
    onDismissModal: () => void;
}

type SessionListFilterProps = OwnProps

// TODO: After clicking on a soundwalk display that name in the header
// TODO: add a button to remove soundwalk 

const MySoundwalks: React.FC<SessionListFilterProps> = ({ onDismissModal }) => {
    const { state, dispatch } = React.useContext(appContext);
    const [selected, setSelected] = useState<string>('Lake');

    const { soundwalks, user: { did3 } } = state;


    const handleSelectSoundwalk = async (soundwalkName: any) => {
        try {
            console.log(state.user.selectedSoundwalk)
            await selectSoundwalk({ state, dispatch })(soundwalkName)
        } catch (error) {
            console.error(error)
        }
    }

    // filter out the walks that I added before, might be able to remove this later
    const mySoundwalks = soundwalks.filter((item: any) => item.author === did3)
        .map((item: any) => item.message)
        .filter((item: any) => typeof item == 'object')

    console.log("mySoundwalks", mySoundwalks)

    return (
        <>
            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>
                    {/* FIXME: sort of working but items are all off by one */}
                    <IonRadioGroup value={selected} onIonChange={e => {
                        setSelected(e.detail.value)
                        handleSelectSoundwalk({ selected })
                    }}>
                        {mySoundwalks.map((item: any, index: number) =>
                            <IonItem key={index}>
                                <IonLabel>{item.name}</IonLabel>
                                <IonRadio value={item.name} />
                            </IonItem>
                        )}
                    </IonRadioGroup>
                </IonList>


                {/* TODO: add some top margin here */}
                <div className="location-background">
                    <IonButton expand="block" onClick={onDismissModal}>Select Soundwalk</IonButton>
                    <IonButton fill="clear" size="large" onClick={onDismissModal} routerLink="/new-soundwalk" >
                        <IonIcon icon={addCircleOutline} slot="icon-only"></IonIcon>
                    </IonButton>
                </div>
            </IonContent>
        </>
    );
};

export default MySoundwalks;
