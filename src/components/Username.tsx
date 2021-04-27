import { IonAvatar, IonItem, IonLabel } from '@ionic/react'
import React, { useEffect } from 'react';

interface ContainerProps {
    name: string;
    details: string;
}

const Username: React.FC<ContainerProps> = ({ name, details }) => {

    return (
        <>
            <IonItem lines="none">
            
                <IonLabel>
                    <h3>{name}</h3>
                </IonLabel>
            </IonItem>
        </>
    );
};

export default Username;
