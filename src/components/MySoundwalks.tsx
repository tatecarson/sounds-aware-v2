import React from 'react';
import appContext from "../services/appContext";

import { IonButton, IonContent, IonList, IonItem, IonLabel, IonIcon } from '@ionic/react';
import { addCircleOutline } from 'ionicons/icons';

// import './MySoundwalks.css'

interface OwnProps {
    onDismissModal: () => void;
}

type SessionListFilterProps = OwnProps

// TODO: After clicking on a soundwalk display that name in the header
// TODO: add a button to remove soundwalk 

const MySoundwalks: React.FC<SessionListFilterProps> = ({ onDismissModal }) => {
    const { state, dispatch } = React.useContext(appContext);

    const { soundwalks } = state;

    return (
        <>

            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>

                    {soundwalks.map((item: any, index: number) => (
                        <IonItem button detail onClick={onDismissModal} key={index}>
                            <IonLabel>{item.name.replace('3box.thread.soundwalk.', '')}</IonLabel>
                        </IonItem>
                    ))}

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
