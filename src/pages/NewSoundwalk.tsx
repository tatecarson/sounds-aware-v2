import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButton, IonTitle, IonItem, IonInput } from '@ionic/react';
import './NewSoundwalks.css'
import { addSoundwalk, selectSoundwalk } from '../services/walkActions';
import appContext from "../services/appContext";
import useAsyncEffect from 'use-async-effect';
import useGeolocation from '@rooks/use-geolocation';
import { SoundwalkName } from '../types/app';

const NewSoundwalk: React.FC = () => {
    const { state, dispatch } = React.useContext(appContext);
    const [name, setName] = useState("hello");
    const [addedSoundwalk, setAddedSoundwalk] = useState<boolean>(false)
    const location = useGeolocation()
    const history = useHistory();

    const handleAddSoundwalk = async (name: SoundwalkName) => {
        // setLoading(true);
        try {
            // FIXME: what is making this component unmount? 
            await addSoundwalk({ state, dispatch })(name, location)

            // make selected 
            setAddedSoundwalk(true)
        } catch (error) {
            console.error(error)
        }
    }

    // FIXME: 
    // Warning: Can't perform a React state update on an unmounted component. This is a no-op, but it indicates a memory leak in your application. To fix, cancel all subscriptions and asynchronous tasks in a useEffect cleanup function

    // do this to wait for state to update
    useAsyncEffect(async () => {
        if (addedSoundwalk) {

            await selectSoundwalk({ state, dispatch })(name)
            setName('')
            setAddedSoundwalk(false)
        }
    }, [addedSoundwalk])

    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">New Soundwalk</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <div className="ion-padding">
                    <IonItem>
                        <IonInput
                            value={name}
                            placeholder="Enter soundwalk name"
                            onIonChange={e => setName(e.detail.value!)}
                            // inputmode="text"
                            type="text"
                            minlength={2}
                            maxlength={48}
                        ></IonInput>
                    </IonItem>

                    {/* goes back to create but filled in with a new blank soundwalk */}
                    <IonButton expand="block" fill="outline" onClick={() =>
                        handleAddSoundwalk(name)
                            .then(() => history.push("/create"))
                    }>Next</IonButton>
                    {/* goes back to whaterver was there before */}
                    <IonButton expand="block" fill="outline" routerLink="create">Cancel</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
