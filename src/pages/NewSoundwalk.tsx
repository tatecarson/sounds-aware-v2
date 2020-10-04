import React, { useState } from 'react';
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
                    <IonButton expand="block" fill="outline">Next</IonButton>

                    <IonButton expand="block" fill="outline">Cancel</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
