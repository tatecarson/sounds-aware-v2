import React from 'react';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent } from '@ionic/react';

import './StoppingPlace.css'

interface OwnProps {
    onDismissModal: () => void;
}
  
  
type SessionListFilterProps = OwnProps 

const StoppingPlace: React.FC<SessionListFilterProps> = ({onDismissModal}) => {

    return (
        <>
          <IonHeader translucent={true}>
            <IonToolbar>
              <IonButtons slot="start">
               
                  <IonButton onClick={onDismissModal}>Cancel</IonButton>
             
        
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
              <h2>Lake spot 1</h2>
            </div>
            <div className="ion-padding location-detail">
                <p>original recording</p>
                <audio src="" controls></audio>
                <p>Restoration score: 0.8</p>
            </div>
           </IonContent>
        </>
      );
};

export default StoppingPlace;
