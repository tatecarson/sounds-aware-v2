import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, } from '@ionic/react';
import Map from '../components/Map'
import { login } from "../services/userActions";
import { getSubscribedSoundwalks } from '../services/walkActions'
import useAsyncEffect from "use-async-effect";
import './Home.css';
import ProfileHover from 'profile-hover';
import appContext from "../services/appContext";
import { WALLET_TYPE } from "../types/app";

const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);

  useAsyncEffect(async () => {
    console.time('start login')
    await handleLogin('web3');
    console.timeLog("finish login")
    // await getSubscribedSoundwalks({ state, dispatch })()
    // setLoading(false);
  }, []);

  const handleLogin = async (wallet: WALLET_TYPE) => {
    try {
      // toggleModalOpen();
      await login({ state, dispatch })(wallet);
      console.log(state.soundwalks)
    } catch (error) {
      console.error(error);
    }
  };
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
