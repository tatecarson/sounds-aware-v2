import React, { useEffect } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import NearbySoundwalks from '../components/NearbySoundwalks';
import AllSoundwalks from '../components/AllSoundwalks';
import { showTabs } from '../utils/tabs';

const Discover: React.FC = () => {
  useEffect(() => showTabs())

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
        {/* TODO: show ones that are close and list all below */}
        <AllSoundwalks name={'placeholder'}></AllSoundwalks>
      </IonContent>
    </IonPage>
  );
};

export default Discover;
