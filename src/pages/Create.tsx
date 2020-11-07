import React, { useState } from 'react';
import useAsyncEffect from "use-async-effect";
import {
  IonContent, IonPage, IonFab, IonFabButton, IonIcon, IonButton, IonToolbar, IonHeader,
  IonTitle, IonFabList, IonAlert
} from '@ionic/react';
import { create, addCircle, settings, chevronUpCircleOutline, trashOutline } from 'ionicons/icons';
import CreateSoundwalkMap from '../components/CreateSoundwalkMap'
import { getSurvey } from '../services/walkActions'
import { login } from "../services/userActions";
import appContext from "../services/appContext";
import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';
import { WALLET_TYPE } from "../types/app";

const Create: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [deletedSoundwalk, setDeletedSoundwalk] = useState(false);
  const { state, dispatch } = React.useContext(appContext);
  const { soundwalks, user: { did3, selectedSoundwalk } } = state;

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
      const survey = await getSurvey({ state, dispatch })()
      console.log(selectedSoundwalk)
    } catch (error) {
      console.error(error);
    }
  }


  const handleDeleteSoundwalk = async () => {
    try {
      if (selectedSoundwalk) {
        console.log("selectedSoundwalk", selectedSoundwalk)
        await removeSoundwalk({ state, dispatch })(selectedSoundwalk)
        setDeletedSoundwalk(true)
      } else {
        console.log('please select a soundwalk')
      }
    } catch (error) {
      console.error(error)
    }
  }

  useAsyncEffect(async () => {
    if (deletedSoundwalk) {
      await selectSoundwalk({ state, dispatch })('Choose a soundwalk')
      setDeletedSoundwalk(false)
    }

  }, [deletedSoundwalk])
  return (
    <IonPage>
      <IonHeader collapse="condense">
        <IonToolbar>
          <IonTitle>{selectedSoundwalk ?? "Choose a Soundwalk"}</IonTitle>
          <IonButton onClick={handleSurvey}>Hello</IonButton>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          cssClass='my-custom-class'
          header={'Are you sure?'}
          message={"You can not get your soundwalk data back if you delete."}
          buttons={[
            {
              text: 'Cancel',
              role: 'cancel',
              cssClass: 'secondary',
              handler: blah => {
                console.log('Confirm Cancel: blah');

              }
            },
            {
              text: 'Okay',
              handler: () => {
                console.log('Confirm Okay');
                handleDeleteSoundwalk()
              }
            }
          ]}
        />

        {/* DO THIS NEXXTTTTT */}
        {/* TODO: when clicked it adds a stopping wherever user is with the survey */}
        <IonFab horizontal="start" vertical="bottom" slot="fixed">
          <IonFabButton color="dark"><IonIcon icon={chevronUpCircleOutline} /></IonFabButton>
          <IonFabList side="top">
            <IonFabButton color="light" onClick={onClickEdit} ><IonIcon icon={create} /></IonFabButton>
            <IonFabButton onClick={() => setShowAlert(true)}><IonIcon icon={trashOutline} /></IonFabButton>


          </IonFabList>
        </IonFab>


        <IonFab vertical="top" horizontal="end" slot="fixed" edge>
          <IonFabButton routerLink="/new-stopping-place" ><IonIcon icon={addCircle} /></IonFabButton>
        </IonFab>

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
