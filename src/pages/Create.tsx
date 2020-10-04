import React, { useState } from 'react';
import { IonContent, IonPage, IonFab, IonFabButton, IonIcon, IonHeader, IonToolbar, IonButton, IonButtons } from '@ionic/react';
import { create } from 'ionicons/icons';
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
      <IonContent fullscreen>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="end">
              {/* TODO: when clicked it adds a stopping whereever user is*/}
              <IonButton fill="outline">+ New stopping place</IonButton>
            </IonButtons>

          </IonToolbar>
        </IonHeader>
        <IonFab vertical="top" horizontal="start" slot="fixed">
          <IonFabButton onClick={onClickEdit} ><IonIcon icon={create} /></IonFabButton>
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
