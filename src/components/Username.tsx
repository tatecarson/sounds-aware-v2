import React from 'react';
import { IonAvatar, IonLabel, IonItem } from '@ionic/react'

interface ContainerProps {
    name: string;
    details: string;
}

const Username: React.FC<ContainerProps> = ({ name, details }) => {
    return (
        <>
            <IonItem lines="none">
                <IonAvatar slot="end">
                    <img src="https://gravatar.com/avatar/dba6bae8c566f9d4041fb9cd9ada7741?d=identicon&f=y" alt='user' />
                </IonAvatar>
                <IonLabel>
                    <h3>{name}</h3>
                    <p>{details}</p>
                </IonLabel>
            </IonItem>
        </>
    );
};

export default Username;
