import React from 'react';
import { useLocation } from 'react-router-dom'
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent } from '@ionic/react';
import { IonIcon } from '@ionic/react'
import { trashOutline } from 'ionicons/icons'
import appContext from "../services/appContext";

import './StoppingPlace.css'
import { removeSurvey } from '../services/walkActions';
import { Stop } from '../types/app';

interface OwnProps {
  onDismissModal: () => void;
  stop: Stop;
}

type SessionListFilterProps = OwnProps

const StoppingPlace: React.FC<SessionListFilterProps> = ({ onDismissModal, stop }) => {
  const { state, dispatch } = React.useContext(appContext);
  const { user: { selectedSoundwalk } } = state;
  const location = useLocation();

  // only show trash if on create page
  // if user is on create they can only see soundwalks that are theirs 
  const onCreate = location.pathname === "/create"
  const onHome = location.pathname === "/home"
  console.log("🚀 ~ file: StoppingPlace.tsx ~ line 28 ~ onHome", onHome)

  const handleRemoveSurvey = async (stop: Stop) => {
    try {
      console.log('clicked to remove-> ', stop)
      await removeSurvey({ state, dispatch })(stop.postId)
    } catch (error) {
      console.error(error)
    }
  }
  console.log("selected stop ", stop)
  const stopName = stop?.message?.name
  return (
    <>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonButtons slot="start">
            {onCreate && <IonButton onClick={() => { onDismissModal(); handleRemoveSurvey(stop) }}>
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
          {onCreate && <h2>{selectedSoundwalk}</h2>}
          {onHome && <h2>{stopName}</h2>}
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
