import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect } from 'react';

import AllSoundwalks from '../components/AllSoundwalks';
import NearbySoundwalks from '../components/NearbySoundwalks';
import { showTabs } from '../utils/tabs';
import useGeolocation from '@rooks/use-geolocation';

const Discover: React.FC = () => {
  useEffect(() => showTabs())
  const location = useGeolocation()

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
        <NearbySoundwalks name={'hi'} location={location} />
        {/* BrowseAll */}
        <AllSoundwalks name={'placeholder'} location={location}></AllSoundwalks>
      </IonContent>
    </IonPage>
  );
};

export default Discover;
