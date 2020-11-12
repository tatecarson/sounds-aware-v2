import React, { useState } from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonButton, IonTitle, IonItem, IonInput, IonAlert } from '@ionic/react';

// FIXME: need some padding after the input
import './NewSoundwalks.css'
// import { removeSoundwalk, selectSoundwalk } from '../services/walkActions';
import appContext from "../services/appContext";

const NewSoundwalk: React.FC = () => {
    const { state } = React.useContext(appContext);
    const [name, setName] = useState<string>();
    // const [loading, setLoading] = React.useState<boolean>(true);

    const [showAlert, setShowAlert] = useState(false);

    const { user: { selectedSoundwalk } } = state;
    console.log("NewSoundwalk:React.FC -> selectedSoundwalk ", selectedSoundwalk)

    const handleEditSoundwalkName = async (name: any) => {
        // setLoading(true);
        try {
            // TODO:  Acutally you can't edit posts, maybe come back to this
            // if there's a better way 
        } catch (error) {
            console.error(error)
        }
    }

    // const handleDeleteSoundwalk = async () => {
    //     try {
    //         if (selectedSoundwalk) {
    //             await removeSoundwalk({ state, dispatch })(selectedSoundwalk)
    //             await selectSoundwalk({ state, dispatch })('Choose a soundwalk')
    //         } else {
    //             console.log('please select a soundwalk')
    //         }
    //     } catch (error) {
    //         console.error(error)
    //     }
    // }

    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Edit Soundwalk</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <div className="ion-padding">

                    <IonButton onClick={() => setShowAlert(true)} expand="block">Show Alert 3</IonButton>


                    <IonAlert
                        isOpen={showAlert}
                        onDidDismiss={() => setShowAlert(false)}
                        cssClass='my-custom-class'
                        header={'Are you sure?'}
                        message={"You can not get your soundwalk data back if you delete."}
                        buttons={[
                            {
                                text: 'Cancel',
                                role: 'cancel',
                                cssClass: 'secondary',
                                handler: blah => {
                                    console.log('Confirm Cancel: blah');

                                }
                            },
                            {
                                text: 'Okay',
                                handler: () => {
                                    console.log('Confirm Okay');
                                    handleEditSoundwalkName(name)
                                }
                            }
                        ]}
                    />



                    <IonItem>
                        <IonInput value={name} placeholder="Enter new soundwalk name" onIonChange={e => setName(e.detail.value!)}></IonInput>
                    </IonItem>

                    {/* goes back to create but filled in with a new blank soundwalk */}
                    <IonButton expand="block" fill="outline" onClick={() => handleEditSoundwalkName(name)} routerLink="create">Save</IonButton>
                    {/* goes back to whaterver was there before */}
                    <IonButton expand="block" fill="outline" routerLink="create">Cancel</IonButton>

                    <IonButton expand="block" fill="outline" color="danger" onClick={() => setShowAlert(true)} routerLink="create">Delete Soundwalk</IonButton>

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewSoundwalk;
