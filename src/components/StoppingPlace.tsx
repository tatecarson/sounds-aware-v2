import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonAlert } from '@ionic/react';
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


  const handleRemoveSurvey = async (stop: any) => {
    try {
      console.log('clicked to remove-> ', stop)
      await removeSurvey({ state, dispatch })(stop.postId)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
      <IonHeader translucent={true}>
        <IonToolbar>
          <IonButtons slot="start">
            <IonButton onClick={() => { onDismissModal(); handleRemoveSurvey(stop) }}>
              <IonIcon icon={trashOutline}></IonIcon>
            </IonButton>
          </IonButtons>

          <IonTitle>
            Stopping Place
          </IonTitle>

          <IonButtons slot="end">
            <IonButton onClick={onDismissModal} strong>Done</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      {/* Can't figure out the alert coming from the drawer, it cancels the alert */}
      <IonContent>
        <div className="location-background">
          <h2>{selectedSoundwalk}</h2>
        </div>
        <div className="ion-padding location-detail">
          <p>original recording</p>
          <audio src="" controls></audio>
          <p>Restoration score: 0.8</p>
          <p>By: {stop && stop.author}</p>
        </div>
      </IonContent>
    </>
  );
};

export default StoppingPlace;
