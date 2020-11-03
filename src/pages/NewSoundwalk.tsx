import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButton, IonTitle, IonItem, IonInput } from '@ionic/react';

// FIXME: need some padding after the input
import './NewSoundwalks.css'
import { addSoundwalk, selectSoundwalk } from '../services/walkActions';
import appContext from "../services/appContext";

const NewSoundwalk: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const [name, setName] = useState<string>();
    const [loading, setLoading] = React.useState<boolean>(true);

    const handleAddSoundwalk = async (name: any) => {
        setLoading(true);
        try {
            await addSoundwalk({ state, dispatch })(name)

            // make selected 
            await selectSoundwalk({ state, dispatch })({ selected: name })
            setName('')
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">New Soundwalk</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <div className="ion-padding">
                    <IonItem>
                        <IonInput value={name} placeholder="Enter soundwalk name" onIonChange={e => setName(e.detail.value!)}></IonInput>
                    </IonItem>

                    {/* goes back to create but filled in with a new blank soundwalk */}
                    <IonButton expand="block" fill="outline" onClick={() => handleAddSoundwalk(name)} routerLink="create">Next</IonButton>
                    {/* goes back to whaterver was there before */}
                    <IonButton expand="block" fill="outline" routerLink="create">Cancel</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
