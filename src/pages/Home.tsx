import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, } from '@ionic/react';
import Map from '../components/Map'
import './Home.css';
import ProfileHover from 'profile-hover';
import appContext from "../services/appContext";

const Home: React.FC = () => {
  const { state, dispatch } = React.useContext(appContext);

  return (
    <IonPage>
      <IonContent >
        <IonHeader collapse="condense">
          <IonToolbar>
            {/* <IonTitle size="large">Survey</IonTitle>
                         */}
            <ProfileHover address={state.user.walletAddress}></ProfileHover>
          </IonToolbar>
        </IonHeader>

        {/* <IonButton onClick={() => setShowModal(true)}>Show Modal</IonButton> */}
        <Map height="100%"></Map>
      </IonContent>
    </IonPage>
  );
};

export default Home
