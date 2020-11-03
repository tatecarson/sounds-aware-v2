import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButton, IonTitle, IonItem, IonInput } from '@ionic/react';

// FIXME: need some padding after the input
import './NewSoundwalks.css'
import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';
import appContext from "../services/appContext";

const NewSoundwalk: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const [name, setName] = useState<string>();
    const [loading, setLoading] = React.useState<boolean>(true);

    const { user: { selectedSoundwalk } } = state;
    console.log("NewSoundwalk:React.FC -> selectedSoundwalk ", selectedSoundwalk)

    const handleEditSoundwalkName = async (name: any) => {
        setLoading(true);
        try {
            // TODO: change soundwalk name
        } catch (error) {
            console.error(error)
        }
    }

    const handleDeleteSoundwalk = async () => {
        try {
            if (selectedSoundwalk) {
                await removeSoundwalk({ state, dispatch })(selectedSoundwalk)
                await selectSoundwalk({ state, dispatch })('Choose a soundwalk')
            } else {
                console.log('please select a soundwalk')
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Edit Soundwalk</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <div className="ion-padding">
                    <IonItem>
                        <IonInput value={name} placeholder="Enter new soundwalk name" onIonChange={e => setName(e.detail.value!)}></IonInput>
                    </IonItem>

                    {/* goes back to create but filled in with a new blank soundwalk */}
                    <IonButton expand="block" fill="outline" onClick={() => handleEditSoundwalkName(name)} routerLink="create">Next</IonButton>
                    {/* goes back to whaterver was there before */}
                    <IonButton expand="block" fill="outline" routerLink="create">Cancel</IonButton>

                    <IonButton expand="block" fill="outline" color="danger" onClick={() => handleDeleteSoundwalk()} routerLink="create">Delete Soundwalk</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
