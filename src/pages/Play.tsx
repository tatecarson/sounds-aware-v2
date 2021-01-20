import React, { useState, useEffect } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle } from '@ionic/react';
import useGeolocation from '@rooks/use-geolocation';
import CreateSoundwalkMap from "../components/CreateSoundwalkMap"
import appContext from "../services/appContext";
import PlayBar from '../components/PlayBar'
import { hideTabs } from '../utils/tabs'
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
    hideTabs()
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
      </IonContent>
      <PlayBar></PlayBar>
    </IonPage>
  );
};

export default Play
