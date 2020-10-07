import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, } from '@ionic/react';
import * as Survey from "survey-react";
import * as widgets from "surveyjs-widgets"
import { json } from "../data/survey_json";

import "survey-react/survey.css";
import "./NewStoppingPlace.css"

Survey.StylesManager.applyTheme("stone");
widgets.microphone(Survey);

function sendDataToServer(survey: any) {
    //send Ajax request to your web server.
    alert("The results are:" + JSON.stringify(survey.data));
}

const NewStoppingPlace: React.FC = () => {
    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <Survey.Survey json={json} onComplete={sendDataToServer} />
                <div className="ion-padding">

                    {/* <IonButton expand="block" fill="outline" href="create">Submit</IonButton> */}

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
