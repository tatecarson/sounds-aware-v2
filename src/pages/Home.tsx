import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonLoading } from '@ionic/react';
import Map from '../components/Map'
import { login } from "../services/userActions";
import useAsyncEffect from "use-async-effect";
import './Home.css';
import appContext from "../services/appContext";
import { WALLET_TYPE } from "../types/app";
import { selectSoundwalk } from "../services/walkActions";
import useGeolocation from '@rooks/use-geolocation';


const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const { user: { selectedSoundwalk } } = state;
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  const location: any = useGeolocation()

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      if (!state.user.loggedIn) {
        await login({ state, dispatch })(wallet);

        // try to add soundwalks again? 

        setLoggedIn(true)
      }
    } catch (error) {
      console.error(error);
    }
  };

  useAsyncEffect(async () => {
    if (!state.user.loggedIn) {
      console.time('start login')
      await handleLogin('web3');
      console.timeLog("finish login")
    } else {
      setLoading(false)
    }
  }, []);


  useAsyncEffect(async () => {
    if (loggedIn) {
      await selectSoundwalk({ state, dispatch })(selectedSoundwalk)
      setLoading(false)
    }
  }, [loggedIn])

  return (
    <IonPage>
      <IonContent>
        <IonHeader>
          <IonToolbar>
            <IonTitle>{state.user.walletAddress}</IonTitle>
            {/* <ProfileHover address={state.user.walletAddress}></ProfileHover> */}

          </IonToolbar>
        </IonHeader>
        {loading ? (
          <IonLoading
            cssClass='my-custom-class'
            isOpen={loading}
            // onDidDismiss={() => setLoading(false)}
            message={'Please wait...'}
          // duration={10000}
          />
        ) : (<Map height="100%" location={location}></Map>)
        }
      </IonContent>
    </IonPage>
  );
};

export default Home
