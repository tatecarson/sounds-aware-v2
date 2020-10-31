import React, { useState } from 'react';
import { IonContent, IonPage, IonFab, IonFabButton, IonIcon, IonButton, IonToolbar, IonHeader } from '@ionic/react';
import { create, addCircle } from 'ionicons/icons';
import CreateSoundwalkMap from '../components/CreateSoundwalkMap'
import { getSurvey } from '../services/walkActions'
import { login } from "../services/userActions";
import useAsyncEffect from "use-async-effect";
import appContext from "../services/appContext";
import { WALLET_TYPE } from "../types/app";

const Create: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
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

  const onClickEdit = () => {
    setShowModal(true);
    setShowMySoundwalks(true);
    setShowStoppingPlace(false);
  }

  const handleSurvey = async () => {
    try {
      // console.log("state: ", state)
      const survey = await getSurvey({ state, dispatch })()
      console.log("handleSurvey -> survey", survey)
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <IonPage>
      <IonContent>


        {/* DO THIS NEXXTTTTT */}
        {/* TODO: when clicked it adds a stopping wherever user is with the survey */}
        <IonFab vertical="top" horizontal="start" slot="fixed">
          <IonFabButton onClick={onClickEdit} ><IonIcon icon={create} /></IonFabButton>
        </IonFab>
        <IonFab vertical="top" horizontal="end" slot="fixed">
          <IonFabButton routerLink="/new-stopping-place" ><IonIcon icon={addCircle} /></IonFabButton>
        </IonFab>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonButton onClick={handleSurvey}>Hello</IonButton>
            {/* <ProfileHover address={state.user.walletAddress}></ProfileHover> */}
          </IonToolbar>
        </IonHeader>
        <CreateSoundwalkMap
          height="100vh"
          showModal={showModal}
          setShowModal={setShowModal}
          showMySoundwalks={showMySoundwalks}
          setShowMySoundwalks={setShowMySoundwalks}
          showStoppingPlace={showStoppingPlace}
          setShowStoppingPlace={setShowStoppingPlace}
        ></CreateSoundwalkMap>

      </IonContent>
    </IonPage>
  );
};

export default Create;
