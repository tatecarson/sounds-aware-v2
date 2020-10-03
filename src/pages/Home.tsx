import React from 'react';
import { IonContent, IonPage } from '@ionic/react';
import Map from '../components/Map'
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen>
        <Map height="100%"></Map>
      </IonContent>
    </IonPage>
  );
};

export default Home
