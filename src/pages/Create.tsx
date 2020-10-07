import React, { useState } from 'react';
import { IonContent, IonPage, IonFab, IonFabButton, IonIcon } from '@ionic/react';
import { create, addCircle } from 'ionicons/icons';
import CreateSoundwalkMap from '../components/CreateSoundwalkMap'

const Create: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);

  const onClickEdit = () => {
    setShowModal(true);
    setShowMySoundwalks(true);
    setShowStoppingPlace(false);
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
          <IonFabButton href="/new-stopping-place" ><IonIcon icon={addCircle} /></IonFabButton>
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
