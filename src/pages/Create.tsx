import {
  IonAlert,
  IonContent,
  IonFab,
  IonFabButton,
  IonFabList,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar
} from '@ionic/react';
import React, { useEffect, useState } from 'react';
import { addCircle, chevronUpCircleOutline, create, trashOutline } from 'ionicons/icons';
import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';

import CreateSoundwalkMap from '../components/CreateSoundwalkMap'
import appContext from "../services/appContext";
import useAsyncEffect from "use-async-effect";
import useGeolocation from '@rooks/use-geolocation';
import { useHistory } from "react-router-dom";

const Create: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);
  const history = useHistory();

  // const [loading, setLoading] = useState<boolean>(true);
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showNoSoundwalksAlert, setShowNoSoundwalksAlert] = useState(false);
  const [showNoStopsToast, setShowNoStopsToast] = useState(false);

  const [deletedSoundwalk, setDeletedSoundwalk] = useState(false);
  const [locationState, setLocationState] = useState(null);

  const location:any = useGeolocation()

  const { soundwalks, user: { selectedSoundwalk, selectedSoundwalkThread: { stops } } } = state;


  const onClickEdit = () => {
    setShowModal(true);
    setShowMySoundwalks(true);
    setShowStoppingPlace(false);
  }

  useEffect(() => {
    //  set before the user has clicked the location button
    if (location) {
      setLocationState(location)
    }
  }, [location])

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
      console.error('Add a stop to the soundwalk!')
      setShowNoStopsToast(true);
    }
  }, [soundwalks, stops])

  const title = typeof selectedSoundwalk == "string" ? selectedSoundwalk : 'Choose a soundwalk'
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{title ?? "Choose a Soundwalk"}</IonTitle>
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
          locationState = {locationState}
          setLocationState = {setLocationState}
        ></CreateSoundwalkMap>

      </IonContent>
    </IonPage>
  );
};

export default Create;
