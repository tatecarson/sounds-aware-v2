import React, { useEffect, useState } from 'react';
import useAsyncEffect from "use-async-effect";
import { useHistory } from "react-router-dom";
import {
  IonContent, IonPage, IonFab, IonFabButton, IonIcon, IonButton, IonToolbar, IonHeader,
  IonTitle, IonFabList, IonAlert, IonToast
} from '@ionic/react';
import { create, addCircle, chevronUpCircleOutline, trashOutline } from 'ionicons/icons';
import useGeolocation from '@rooks/use-geolocation';

import CreateSoundwalkMap from '../components/CreateSoundwalkMap'
import { getSurvey } from '../services/walkActions'

import appContext from "../services/appContext";
import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';

// TODO: if soundwalks is empty give modal to create new soundwalk

const Create: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const history = useHistory();

  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showNoSoundwalksAlert, setShowNoSoundwalksAlert] = useState(false);
  const [showNoStopsToast, setShowNoStopsToast] = useState(false);

  const [deletedSoundwalk, setDeletedSoundwalk] = useState(false);

  const location: any = useGeolocation()
  console.log("🚀 ~ file: Create.tsx ~ line 32 ~ location", location)

  const { soundwalks, user: { selectedSoundwalk, selectedSoundwalkThread: { stops } } } = state;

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
    let isMounted = true; // note this flag denote mount status
    if (deletedSoundwalk) {
      await selectSoundwalk({ state, dispatch })('Choose a soundwalk')
      if (isMounted) {
        setDeletedSoundwalk(false)
      }
    }
    return () => { isMounted = false }; // use effect cleanup to set flag false, if unmounted

  }, [deletedSoundwalk])

  // alert the user about no soundwalks or stops
  useEffect(() => {
    if (!soundwalks.length) {
      setShowNoSoundwalksAlert(true)
    } else if (stops.length === 0) {
      console.error('Add a soundwalk!')
      setShowNoStopsToast(true);
    }
  }, [soundwalks, stops])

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
        <IonToast
          isOpen={showNoStopsToast}
          position='middle'
          onDidDismiss={() => setShowNoStopsToast(false)}
          message="Click the plus button to add stops to your soundwalk. ⬈ "
          duration={3000}
        />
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

        <IonAlert
          isOpen={showNoSoundwalksAlert}
          onDidDismiss={() => setShowNoSoundwalksAlert(false)}
          cssClass='my-custom-class'
          header={"You haven't created any soundwalks yet"}
          message={"Would you like to make one now?"}
          buttons={[
            {
              text: 'Cancel',
              role: 'cancel',
            },
            {
              text: 'Okay',
              handler: () => {
                history.push("/new-soundwalk")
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



      </IonContent>
    </IonPage>
  );
};

export default Create;
