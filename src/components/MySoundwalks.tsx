import React from 'react';
import { IonButton, IonContent, IonList, IonItem, IonLabel, IonIcon } from '@ionic/react';
import { addCircleOutline } from 'ionicons/icons';

// import './MySoundwalks.css'

interface OwnProps {
    onDismissModal: () => void;
}

type SessionListFilterProps = OwnProps

const MySoundwalks: React.FC<SessionListFilterProps> = ({ onDismissModal }) => {

    return (
        <>

            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>
                    <IonItem button detail onClick={onDismissModal}>
                        <IonLabel>Pokémon Yellow</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>Mega Man X</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>The Legend of Zelda</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>Pac-Man</IonLabel>
                    </IonItem>
                    <IonItem>
                        <IonLabel>Super Mario World</IonLabel>
                    </IonItem>
                </IonList>
                {/* TODO: add some top margin here */}
                <div className="location-background">
                    <IonButton fill="clear" size="large" onClick={onDismissModal} routerLink="/new-soundwalk" >
                        {/* onClick={e => playValue ? setPlayValue(false) : setPlayValue(true)} */}
                        <IonIcon icon={addCircleOutline} slot="icon-only"></IonIcon>
                    </IonButton>

                </div>
            </IonContent>
        </>
    );
};

export default MySoundwalks;
