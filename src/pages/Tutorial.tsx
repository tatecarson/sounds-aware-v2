import './Tutorial.scss';

import { IonButton, IonButtons, IonContent, IonHeader, IonIcon, IonPage, IonSlide, IonSlides, IonToolbar } from '@ionic/react';
import React, { useRef, useState } from 'react';

import { RouteComponentProps } from 'react-router';
import { arrowForward } from 'ionicons/icons';

const Tutorial: React.FC<{onDismiss: () => void}> = ({onDismiss}) => {
  const [showSkip, setShowSkip] = useState(true);
  const slideRef = useRef<HTMLIonSlidesElement>(null);




  return (
    <IonPage id="tutorial-page">
      <IonHeader no-border>
        <IonToolbar>
          <IonButtons slot="end">
           <IonButton color='primary' onClick={() => onDismiss()}>Close</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>

        <IonSlides ref={slideRef} pager={false}>
          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-1.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">
              Welcome to <b>Sounds Aware</b>
            </h2>
            <p>
            <b>Sounds Aware</b> is a mobile web app that allows users to record soundwalks and share them so that other people can experience them. 
            </p>
          </IonSlide>

          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-1.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">
             Explore stops 
            </h2>
            <p>
                The home screen shows every stop belonging to every soundwalk and user. Here you can explore an overview of all of the restorativeness scores for an area by different users. 
            </p>
          </IonSlide>

          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-2.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">Create a Soundwalk</h2>
            
            <p>
                To create a soundwalk go to the create page and create a new walk. Walk around your environment and add stopping points whenever you feel the need. At each stopping point you will be asked to answer a series of questions about the restorativeness of that location. This information will be used later to sonify your walk. 
            </p>
           
          </IonSlide>

          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-2.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">Experience a Soundwalk</h2>
            
            <p>
                See the discover page to find other users soundwalks. Here soundwalks that are close to your location are listed. Once you find a walk to experience you can hear a sonification of that walk by going to each stopping place you see on the map. Be sure to listen to the current environment and compare to what the soundwalk creator must have been perceiving when the walk was created. 
            </p>
          </IonSlide>

          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-3.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">Background</h2>
            <p>
            <b>Sounds Aware</b> aims to be a social app that is restorative to our attention. It does this by encouraging experience of nature and by using decentralized technology that exists outside of the attention economy.
            </p>
          </IonSlide>

          <IonSlide>
            {/* <img src="assets/img/ica-slidebox-img-4.png" alt="" className="slide-image" /> */}
            <h2 className="slide-title">Ready to Create?</h2>
            <IonButton fill="clear" onClick={() => onDismiss()}>
              Continue
              <IonIcon slot="end" icon={arrowForward} />
            </IonButton>
          </IonSlide>
        </IonSlides>
      </IonContent>
    </IonPage>
  );
};

export default Tutorial