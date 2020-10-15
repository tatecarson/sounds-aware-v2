import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle, IonButton } from '@ionic/react';
import * as Survey from "survey-react";
import * as widgets from "surveyjs-widgets"
import { json } from "../data/survey_json";

import "survey-react/survey.css";
import "./NewStoppingPlace.css"
import { addSurvey } from '../services/blogActions';
import { initialState } from "../types/app";
import appReducer from "../services/appReducer";

Survey.StylesManager.applyTheme("stone");
widgets.microphone(Survey);

// function sendDataToServer(survey: any) {
//     //send Ajax request to your web server.
//     alert("The results are:" + JSON.stringify(survey.data));
// }


const NewStoppingPlace: React.FC = () => {

    // const {
    //     space,
    //     user: { isAdmin },
    // } = state;

    // console.log("state at newstoppingplace: " + space)
    return (
        <IonPage>

            <IonContent>
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Survey</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <Survey.Survey json={json} onComplete={addSurvey} />
                <div className="ion-padding">

                    {/* <IonButton expand="block" fill="outline" onClick={addSurvey}>Submit</IonButton> */}

                </div>

            </IonContent>
        </IonPage>
    );
};

export default NewStoppingPlace;
