import './StoppingPlace.css'

import { IonButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/react';

import { IonIcon } from '@ionic/react'
import Nexus from "nexusui";
import React from 'react';
import { Stop } from '../types/app';
import appContext from "../services/appContext";
import { removeSurvey } from '../services/walkActions';
import { trashOutline } from 'ionicons/icons'
import { useLocation } from 'react-router-dom'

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

  const handleRemoveSurvey = async (stop: Stop) => {
    try {
      console.log('clicked to remove-> ', stop)
      await removeSurvey({ state, dispatch })(stop.postId)
    } catch (error) {
      console.error(error)
    }
  }

  const stopName = stop?.message?.name

  const surveyResults = Object.values(stop.message).filter(values => parseFloat(values))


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
          <p>Restoration score: {Nexus.average(surveyResults)}</p>
          <p>By: {stop.author}</p>
        </div>}
      </IonContent>
    </>
  );
};

export default StoppingPlace;
