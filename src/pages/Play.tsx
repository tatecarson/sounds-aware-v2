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
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [deletedSoundwalk, setDeletedSoundwalk] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  const { user: { selectedSoundwalk } } = state
  const location: any = useGeolocation()

  useEffect(() => {
    if (selectedSoundwalk) {
      setLoading(false)
    }
  }, [selectedSoundwalk])
  console.log("🚀 ~ file: Play.tsx ~ line 28 ~ selectedSoundwalk", selectedSoundwalk)

  // TODO: get name from when you click on map details, 
  // may need to wait for it to load blah blah 
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>{selectedSoundwalk && selectedSoundwalk}</IonTitle>
          <IonButtons>
            <IonBackButton defaultHref="discover"></IonBackButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        {
          loading ? (
            <IonLoading
              cssClass='my-custom-class'
              isOpen={loading}
              // onDidDismiss={() => setLoading(false)}
              message={'Please wait...'}
            // duration={10000}
            />
          ) : (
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
            )
        }
        <PlayBar></PlayBar>
      </IonContent>
    </IonPage>
  );
};

export default Play
