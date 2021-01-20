import React, { useState, useEffect } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle } from '@ionic/react';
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

  const { user: { selectedSoundwalk } } = state
  const location: any = useGeolocation()

  const title = typeof selectedSoundwalk == "string" ? selectedSoundwalk : 'Choose a soundwalk'

  useEffect(() => {
    const tabsEl = document.querySelector('ion-tab-bar');
    if (tabsEl) {
      tabsEl.hidden = true;
    }
  })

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
        {/* FIXME: playbar not showing up... */}
      </IonContent>
      <PlayBar></PlayBar>
    </IonPage>
  );
};

export default Play
