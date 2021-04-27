import './Home.css';
import "./Tutorial.scss"

import { IonContent, IonFab, IonFabButton, IonHeader, IonIcon, IonLoading, IonPage, IonTitle, IonToolbar, useIonModal } from '@ionic/react';
import React, { useState } from 'react';
import { getAllStops, getSoundwalks, selectSoundwalk } from "../services/walkActions";

import Map from '../components/Map'
import Tutorial from "./Tutorial"
import { WALLET_TYPE } from "../types/app";
import appContext from "../services/appContext";
import { helpCircleOutline } from 'ionicons/icons'
import { login } from "../services/userActions";
import useAsyncEffect from "use-async-effect";
import useGeolocation from '@rooks/use-geolocation';

const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const { user: { selectedSoundwalk } } = state;
  const [loggedIn, setLoggedIn] = useState(false);
  const [gotSoundwalk, setGotSoundwalk] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const location: any = useGeolocation()

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      if (!state.user.loggedIn) {
        await login({ state, dispatch })(wallet);
        setLoggedIn(true)
        setLoading(false)
      }
    } catch (error) {
      console.error(error);
    }
  };

  useAsyncEffect(async () => {
    if (!state.user.loggedIn) {
      await handleLogin('web3');
    }
  }, []);

  useAsyncEffect(async () => {
    if (loggedIn) {
      await getSoundwalks({ state, dispatch });
      setGotSoundwalk(true);
    }
  }, [loggedIn])

  useAsyncEffect(async () => {
    if (gotSoundwalk) {
      await selectSoundwalk({ state, dispatch })(selectedSoundwalk)
      await getAllStops({ state, dispatch });
      setLoading(false)
    }
  }, [gotSoundwalk])

  const handleDismiss = () => {
    dismiss();
  };

  const [present, dismiss] = useIonModal(Tutorial, {
    onDismiss: handleDismiss,
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{state.user.walletAddress}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>

        <IonFab vertical="top" horizontal="end" slot="fixed" edge>
          <IonFabButton onClick={() => {
            present({
              cssClass: 'modal-class',
            });
          }}><IonIcon icon={helpCircleOutline} /></IonFabButton>
        </IonFab>

        {loading ? (
          <IonLoading
            cssClass='my-custom-class'
            isOpen={loading}
            // onDidDismiss={() => present()}
            message={'Please wait while we download your data.'}
          />
        ) :
          (<Map height="100%" location={location}></Map>)
        }
      </IonContent>
    </IonPage>
  );
};

export default Home
