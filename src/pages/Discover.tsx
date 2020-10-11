import React from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import NearbySoundwalks from '../components/NearbySoundwalks';
import AllSoundwalks from '../components/AllSoundwalks';

// import './Tab2.css';

const Discover: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Discover</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Discover</IonTitle>
          </IonToolbar>
        </IonHeader>

        {/* Nearby */}
        <NearbySoundwalks name={'hi'} />
        {/* BrowseAll */}
        <AllSoundwalks name={'placeholder'}></AllSoundwalks>
      </IonContent>
    </IonPage>
  );
};

export default Discover;
