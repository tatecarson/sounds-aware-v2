import React from 'react';
import { IonContent, IonPage } from '@ionic/react';
import CreateSoundwalkMap from '../components/CreateSoundwalkMap'

const Create: React.FC = () => {
  return (
    <IonPage>

      <IonContent fullscreen>
        <CreateSoundwalkMap height="100vh"></CreateSoundwalkMap>
      </IonContent>
    </IonPage>
  );
};

export default Create;
