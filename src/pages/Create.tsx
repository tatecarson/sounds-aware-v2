import React, { useState } from 'react';
import useAsyncEffect from "use-async-effect";
import {
  IonContent, IonPage, IonFab, IonFabButton, IonIcon, IonButton, IonToolbar, IonHeader,
  IonTitle, IonFabList, IonAlert, IonLoading
} from '@ionic/react';
import { create, addCircle, chevronUpCircleOutline, trashOutline } from 'ionicons/icons';
import useGeolocation from '@rooks/use-geolocation';

import CreateSoundwalkMap from '../components/CreateSoundwalkMap'
import { getSurvey } from '../services/walkActions'
import { login } from "../services/userActions";
import appContext from "../services/appContext";
import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';
import { WALLET_TYPE } from "../types/app";


const Create: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);

  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [deletedSoundwalk, setDeletedSoundwalk] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);

  const location: any = useGeolocation()
  console.log("🚀 ~ file: Create.tsx ~ line 32 ~ location", location)


  const { user: { selectedSoundwalk } } = state;

  // Login 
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
      console.log("loading -> async ", loading)
      setLoading(false)
    }
  }, [loggedIn])


  const onClickEdit = () => {
    setShowModal(true);
    setShowMySoundwalks(true);
    setShowStoppingPlace(false);
  }

  const handleSurvey = async () => {
    try {
      const survey = await getSurvey({ state, dispatch })()
      console.log("survey", survey)
      console.log(selectedSoundwalk)
    } catch (error) {
      console.error(error);
    }
  }


  const handleDeleteSoundwalk = async () => {
    try {
      console.log("selectedSoundwalk", selectedSoundwalk)
      if (selectedSoundwalk) {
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

  // const handleSetLocation = async (location: any) => {
  //   await setGeolocation({ state, dispatch })(location)
  // }

  const title = typeof selectedSoundwalk == "string" ? selectedSoundwalk : 'Choose a soundwalk'
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{title ?? "Choose a Soundwalk"}</IonTitle>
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

      </IonContent>
    </IonPage>
  );
};

export default Create;
