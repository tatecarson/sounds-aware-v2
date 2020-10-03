import React, { useState } from 'react';
import { IonIcon, IonRange, IonFooter, IonToolbar, IonItem, IonButton } from "@ionic/react"
import { playCircleOutline, stopCircleOutline } from 'ionicons/icons';

import './PlayBar.css'

const PlayBar: React.FC = () => {
  const [rangeValue, setRangeValue] = useState(0);
  const [playValue, setPlayValue] = useState(true);

  let playButton;

  if (playValue) {
    playButton = <IonIcon icon={playCircleOutline} slot="icon-only"></IonIcon>
  } else {
    playButton = <IonIcon icon={stopCircleOutline} slot="icon-only"></IonIcon>
  }

  return (
    <>

      <IonFooter>
        <IonToolbar>

          <IonItem lines="none">
            <IonButton fill="clear" size="large" onClick={e => playValue ? setPlayValue(false) : setPlayValue(true)}>
              {playButton}
            </IonButton>
            <IonRange min={0} max={1} step={0.01} value={rangeValue} onIonChange={e => setRangeValue(e.detail.value as number)} />
          </IonItem>
        </IonToolbar>
      </IonFooter>
    </>
  );
};

export default PlayBar
