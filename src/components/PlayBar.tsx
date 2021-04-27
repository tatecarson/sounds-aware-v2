import './PlayBar.css'

import { IonButton, IonFooter, IonIcon, IonItem, IonToolbar, useIonViewDidEnter, useIonViewWillEnter } from "@ionic/react"
import React, { useState } from 'react';
import { playCircleOutline, stopCircleOutline } from 'ionicons/icons';

const PlayBar: React.FC<any> = ({stop, start, rangeValue, setRangeValue}) => {
  let playButton;
  // Playbar state 
  const [playValue, setPlayValue] = useState(true);

  if (playValue) {
    playButton = <IonIcon icon={playCircleOutline} slot="icon-only"></IonIcon>
    stop()
  } else {
    playButton = <IonIcon icon={stopCircleOutline} slot="icon-only"></IonIcon>
    start()
  }
 
  useIonViewDidEnter(() => {
   console.log('IonViewDidEnter- playbar');
    setPlayValue(true);
    stop();
  });
  // TODO: set playvalue to false if you leave this component 
  return (
    <>

      <IonFooter>
        <IonToolbar>

          <IonItem lines="none">
            <IonButton fill="clear" size="large" onClick={e => playValue ? setPlayValue(false) : setPlayValue(true)}>
              {playButton}
            </IonButton>
            {/* <IonRange min={0} max={1} step={0.01} value={rangeValue} onIonChange={e => setRangeValue(e.detail.value as number)} /> */}
          </IonItem>
        </IonToolbar>
      </IonFooter>
    </>
  );
};

export default PlayBar
