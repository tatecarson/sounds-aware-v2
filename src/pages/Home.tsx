import React, { useState } from 'react';
import { IonContent, IonPage, IonModal, IonButton } from '@ionic/react';
import Map from '../components/Map'
import './Home.css';

import useAsyncEffect from "use-async-effect";
import { initialState, WALLET_TYPE } from "../types/app";
import appReducer from "../services/appReducer";
import { initApp } from "../services/blogActions";
import { login } from "../services/userActions";

const Home: React.FC = () => {
  const [state, dispatch] = React.useReducer(appReducer, initialState);
  const [showModal, setShowModal] = useState(true);

  useAsyncEffect(async () => {
    console.time("finish initApp()");
    await initApp({ state, dispatch })();
    console.timeLog("finish initApp()");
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
  // handleLogin('web3')

  return (
    <IonPage>
      <IonContent >
        <IonModal isOpen={showModal} swipeToClose={true}>

          {/* <p>This is modal content</p> */}
          <IonButton onClick={() => handleLogin('web3')}>Login</IonButton>
          <IonButton onClick={() => setShowModal(false)}>Cancel</IonButton>
        </IonModal>
        {/* <IonButton onClick={() => setShowModal(true)}>Show Modal</IonButton> */}
        <Map height="100%"></Map>
      </IonContent>
    </IonPage>
  );
};

export default Home
