import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, } from '@ionic/react';
import Map from '../components/Map'
import { login } from "../services/userActions";
import useAsyncEffect from "use-async-effect";
import './Home.css';
import ProfileHover from 'profile-hover';
import appContext from "../services/appContext";
import { WALLET_TYPE } from "../types/app";
import { selectSoundwalk } from "../services/walkActions";

const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const { soundwalks, user: { selectedSoundwalk } } = state;
  const [loggedIn, setLoggedIn] = useState(false);

  useAsyncEffect(async () => {
    console.time('start login')
    await handleLogin('web3');
    console.timeLog("finish login")
    // setLoading(false);
    // setLoggedIn(true)
  }, []);

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      await login({ state, dispatch })(wallet);
      setLoggedIn(true)
    } catch (error) {
      console.error(error);
    }
  };



  useAsyncEffect(async () => {
    // FIXME: not creating selectedSoundwalkThread

    if (loggedIn) {
      console.log("soundwalks -> handleLogin", soundwalks)
      console.log("selectedSoundwalk", selectedSoundwalk)
      await selectSoundwalk({ state, dispatch })(selectedSoundwalk)
      // setLoggedIn(false)
    }
  }, [loggedIn])

  return (
    <IonPage>
      <IonContent >
        <IonHeader collapse="condense">
          <IonToolbar>
            {/* <IonTitle size="large">Survey</IonTitle>
                         */}
            <ProfileHover address={state.user.walletAddress}></ProfileHover>
          </IonToolbar>
        </IonHeader>

        {/* <IonButton onClick={() => setShowModal(true)}>Show Modal</IonButton> */}
        <Map height="100%"></Map>
      </IonContent>
    </IonPage>
  );
};

export default Home
