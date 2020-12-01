import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonLoading, IonButton } from '@ionic/react';
import Map from '../components/Map'
import { login } from "../services/userActions";
import useAsyncEffect from "use-async-effect";
import './Home.css';
import appContext from "../services/appContext";
import { WALLET_TYPE } from "../types/app";
import { selectSoundwalk, getSoundwalks, getAllStops } from "../services/walkActions";
import useGeolocation from '@rooks/use-geolocation';


const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const { soundwalks, user: { selectedSoundwalk } } = state;
  const [loggedIn, setLoggedIn] = useState(false);
  const [gotSoundwalk, setGotSoundwalk] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const location: any = useGeolocation()

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      if (!state.user.loggedIn) {
        await login({ state, dispatch })(wallet);
        setLoggedIn(true)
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

  return (
    <IonPage>
      <IonContent>
        <IonHeader>
          <IonToolbar>
            <IonTitle>{state.user.walletAddress}</IonTitle>
            {/* <IonButton onClick={async () => await getSoundwalks()}>Get walks</IonButton> */}
          </IonToolbar>
        </IonHeader>
        {loading ? (
          <IonLoading
            cssClass='my-custom-class'
            isOpen={loading}
            // onDidDismiss={() => setLoading(false)}
            message={'Please wait...'}
          />
        ) :
          (<Map height="100%" location={location}></Map>)
        }
      </IonContent>
    </IonPage>
  );
};

export default Home
