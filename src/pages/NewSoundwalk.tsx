import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButton, IonTitle, IonItem, IonInput } from '@ionic/react';

// FIXME: need some padding after the input
import './NewSoundwalks.css'

const NewSoundwalk: React.FC = () => {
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
                        <IonInput placeholder="name" ></IonInput>
                    </IonItem>

                    {/* goes back to create but filled in with a new blank soundwalk */}
                    <IonButton expand="block" fill="outline" href="create">Next</IonButton>

                    {/* goes back to whaterver was there before */}
                    <IonButton expand="block" fill="outline" href="create">Cancel</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
