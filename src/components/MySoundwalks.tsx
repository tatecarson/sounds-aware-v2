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
    const { soundwalks, user: { did3 } } = state;

    // filter out the walks that I added before, might be able to remove this later
    const mySoundwalks = soundwalks.filter((item: any) => item.author === did3)
        .map((item: any) => item.message)
        .filter((item: any) => typeof item == 'object')

    // TODO: only show soundwalks that were created by current user 
    return (
        <>

            <IonContent>
                <div className="location-background">
                    <h2>My Soundwalks</h2>
                </div>

                <IonList>
                    {mySoundwalks.map((item: any, index: number) =>
                        <IonItem button detail onClick={onDismissModal} key={index}>
                            <IonLabel>{item.name}</IonLabel>
                        </IonItem>
                    )}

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
