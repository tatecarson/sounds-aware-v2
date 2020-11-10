import React, { useState } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';
import appContext from "../services/appContext";
import MySoundwalks from './MySoundwalks';
import StoppingPlace from './StoppingPlace'

import './Map.css';
import { stopSharp } from 'ionicons/icons';

interface MapProps {
    height: string;
    showModal?: boolean;
    setShowModal?: any;
    showMySoundwalks: boolean;
    setShowMySoundwalks: any;
    showStoppingPlace: boolean;
    setShowStoppingPlace: any;
}

const Map = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});


const CreateSoundwalkMap: React.FC<MapProps> = ({ height, showModal, setShowModal, showMySoundwalks, setShowMySoundwalks, showStoppingPlace, setShowStoppingPlace }) => {
    const { state, dispatch } = React.useContext(appContext);
    const [pressStop, setPressStop] = useState()
    const { user: { selectedSoundwalkThread: { stops } } } = state

    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = [[-91.163, 30.414], [-91.161, 30.414]]

    const onClickMarker = () => {
        setShowModal(true);
        setShowStoppingPlace(true);
        setShowMySoundwalks(false);
    }

    const renderDrawerContent = (stop: any) => {
        if (showStoppingPlace) {

            // console.log("renderDrawerContent -> stop", stop)
            return <StoppingPlace stop={stop} onDismissModal={() => setShowModal(false)} />
        } else if (showMySoundwalks) {
            return <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks>;
        }
    }

    // draw the first stop in the center 
    const center = stops[0].message.location || { center: { lat: 30, lng: -90 } }

    console.log("center", center)
    return (
        <>
            <Map
                // eslint-disable-next-line
                style="mapbox://styles/mapbox/streets-v8"
                zoom={[14.37]}
                center={[center.lng, center.lat]}
                containerStyle={{
                    height: height
                }}
                onStyleLoad={(map) => map.resize()}
            >
                <Layer type="line" layout={lineLayout} paint={linePaint}>
                    <Feature coordinates={route} />
                </Layer>
                <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                    {stops.length > 0 && stops.map((stop: any, index: any) =>
                        <Feature coordinates={[stop.message.location.lng, stop.message.location.lat]}
                            onClick={() => { onClickMarker(); setPressStop(stop) }} key={index} />
                    )}
                </Layer>

            </Map>
            <Drawer
                isOpen={showModal}
                autoFocus
                onClose={() => setShowModal(false)}
                anchor={ANCHOR.bottom}
            >
                {renderDrawerContent(pressStop)}
            </Drawer>
        </>
    );
};

export default CreateSoundwalkMap;
