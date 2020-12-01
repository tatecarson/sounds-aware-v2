import React from 'react';
import useAsyncEffect from "use-async-effect";
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { WALLET_TYPE } from "../types/app";
import { login } from "../services/userActions";
import appContext from "../services/appContext";
import NearbySoundwalks from '../components/NearbySoundwalks';
import AllSoundwalks from '../components/AllSoundwalks';

// import './Tab2.css';

const Discover: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);


  // Login 
  useAsyncEffect(async () => {
    if (!state.user.loggedIn) {
      console.time('start login')
      await handleLogin('web3');
      console.timeLog("finish login")
    }
    // setLoading(false);
  }, []);

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      await login({ state, dispatch })(wallet);
    } catch (error) {
      console.error(error);
    }
  };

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

        {/* FIXME: some of these aren't showing up */}
        {/* Nearby */}
        <NearbySoundwalks name={'hi'} />
        {/* BrowseAll */}
        <AllSoundwalks name={'placeholder'}></AllSoundwalks>
      </IonContent>
    </IonPage>
  );
};

export default Discover;
