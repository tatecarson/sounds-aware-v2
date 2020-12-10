import React, { useEffect, useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonLoading } from '@ionic/react';
import useGeolocation from '@rooks/use-geolocation';
import CreateSoundwalkMap from "../components/CreateSoundwalkMap"
import appContext from "../services/appContext";
import PlayBar from '../components/PlayBar'

import './Play.css';

const Play: React.FC = () => {
  const { state } = React.useContext(appContext);
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);;
  const [loading, setLoading] = useState<boolean>(true);

  const { user: { selectedSoundwalk } } = state
  const location: any = useGeolocation()

  const title = typeof selectedSoundwalk == "string" ? selectedSoundwalk : 'Choose a soundwalk'

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>{title ?? "Choose a Soundwalk"}</IonTitle>
          <IonButtons>
            <IonBackButton defaultHref="discover"></IonBackButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>

        <CreateSoundwalkMap
          height="100vh"
          showModal={showModal}
          setShowModal={setShowModal}
          showMySoundwalks={showMySoundwalks}
          setShowMySoundwalks={setShowMySoundwalks}
          showStoppingPlace={showStoppingPlace}
          setShowStoppingPlace={setShowStoppingPlace}
          location={location}
        ></CreateSoundwalkMap>

        <PlayBar></PlayBar>
      </IonContent>
    </IonPage>
  );
};

export default Play
