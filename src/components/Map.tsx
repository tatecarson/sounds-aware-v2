import './Map.css';

import { ILocation, Stop, initialStopsState } from '../types/app';
import React, { useState } from 'react';
import ReactMapboxGl, { Feature, Layer } from 'react-mapbox-gl';

import { IonModal } from '@ionic/react';
import StoppingPlace from '../components/StoppingPlace'
import appContext from "../services/appContext";

interface MapProps {
    height: string;
    location: ILocation;
}

const MapDisplay = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});

const Map: React.FC<MapProps> = ({ height, location }) => {
    const { state } = React.useContext(appContext);
    const { allStops } = state;
    const [showModal, setShowModal] = useState(false);
    const [pressStop, setPressStop] = useState<Stop>(initialStopsState)
    const [locationState, setLocationState] = useState(location);
    const [zoom, setZoom] = useState(11)

    const filterStops = allStops.flat().filter(stop => stop.message.hasOwnProperty('name'))

    return (
        <>
            { locationState && location &&
                <MapDisplay
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[zoom]}
                    center={[locationState.lng, locationState.lat]}
                    containerStyle={{
                        height: height
                    }}
                    onStyleLoad={(map) => map.resize()}
                >
                    {
                        allStops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {
                                filterStops.length && filterStops.map((walks, index: number) =>
                                    <Feature coordinates={[walks.message.location.lng, walks.message.location.lat]}
                                        onClick={() => { setShowModal(true); setPressStop(walks); setZoom(14); setLocationState(walks.message.location); console.log(walks) }} key={index} />
                                )
                            }
                        </Layer>
                    }
                </MapDisplay>}

            <IonModal isOpen={showModal} cssClass='my-custom-class'>
                <StoppingPlace stop={pressStop}
                    onDismissModal={() => setShowModal(false)}

                />
            </IonModal>
        </>
    );

};

export default Map;
