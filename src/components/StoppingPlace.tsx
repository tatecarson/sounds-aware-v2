import React from 'react';
import { useParams, useLocation } from 'react-router-dom'
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent } from '@ionic/react';
import { IonIcon } from '@ionic/react'
import { trashOutline } from 'ionicons/icons'
import appContext from "../services/appContext";

import './StoppingPlace.css'
import { removeSurvey } from '../services/walkActions';

interface OwnProps {
  onDismissModal: () => void;
  stop: any;
}

type SessionListFilterProps = OwnProps


const StoppingPlace: React.FC<SessionListFilterProps> = ({ onDismissModal, stop }) => {
  const { state, dispatch } = React.useContext(appContext);
  const { user: { selectedSoundwalk } } = state;
  const location = useLocation();

  const showTrash = location.pathname === "/create"
  console.log("🚀 ~ file: StoppingPlace.tsx ~ line 27 ~ showTrash", showTrash)

  const handleRemoveSurvey = async (stop: any) => {
    try {
      console.log('clicked to remove-> ', stop)
      await removeSurvey({ state, dispatch })(stop.postId)
    } catch (error) {
      console.error(error)
    }
  }
  console.log("selected stop ", stop)

  return (
    <>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonButtons slot="start">
            {showTrash && <IonButton onClick={() => { onDismissModal(); handleRemoveSurvey(stop) }}>
              <IonIcon icon={trashOutline}></IonIcon>
            </IonButton>}
          </IonButtons>

          <IonTitle>
            Stopping Place
          </IonTitle>

          <IonButtons slot="end">
            <IonButton onClick={onDismissModal} strong>Done</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="location-background">
          {/* TODO: lookup the name with the post ID so it works for create and homescreen */}
          <h2>{selectedSoundwalk}</h2>
        </div>
        {stop && <div className="ion-padding location-detail">
          <p>original recording</p>
          <audio src={stop.message.Record} controls></audio>
          <p>Restoration score: 0.8</p>
          <p>By: {stop.author}</p>
        </div>}
      </IonContent>
    </>
  );
};

export default StoppingPlace;
