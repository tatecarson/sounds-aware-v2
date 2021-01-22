import React, { useEffect } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import useGeolocation from '@rooks/use-geolocation';
import NearbySoundwalks from '../components/NearbySoundwalks';
import AllSoundwalks from '../components/AllSoundwalks';
import { showTabs } from '../utils/tabs';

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
        {/* TODO: do me next--show ones that are close and list all below */}
        <AllSoundwalks name={'placeholder'} location={location}></AllSoundwalks>
      </IonContent>
    </IonPage>
  );
};

export default Discover;
