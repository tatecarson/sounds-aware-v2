import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton } from '@ionic/react';
import Map from '../components/Map'
import PlayBar from '../components/PlayBar'

import './Play.css';


const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonButtons>
            <IonBackButton defaultHref="discover"></IonBackButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>

        <Map height="90%" location={'add geo here eventually '}></Map>
        <PlayBar></PlayBar>
      </IonContent>
    </IonPage>
  );
};

export default Home
