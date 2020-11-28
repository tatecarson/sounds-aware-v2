import React, { useState } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';

import appContext from "../services/appContext";
import MySoundwalks from './MySoundwalks';
import StoppingPlace from './StoppingPlace'

import './Map.css';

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
    const { state } = React.useContext(appContext);
    const [pressStop, setPressStop] = useState()
    const [zoom, setZoom] = useState(12)
    const { user: { selectedSoundwalkThread: { stops } } } = state

    // set center of map to the first stop in the soundwalk 
    const [locationState, setLocationState] = useState({ lng: stops[0]?.message.location.lng, lat: stops[0]?.message.location.lat });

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
        setZoom(14);
    }

    const renderDrawerContent = (stop: any) => {
        if (showStoppingPlace) {
            return <StoppingPlace stop={stop} onDismissModal={() => setShowModal(false)} />
        } else if (showMySoundwalks) {
            return <MySoundwalks onDismissModal={() => setShowModal(false)}></MySoundwalks>;
        }
    }

    return (
        <>
            {
                locationState && <Map
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[zoom]}
                    center={[locationState.lng, locationState.lat]}
                    containerStyle={{
                        height: height
                    }}
                    onStyleLoad={(map) => map.resize()}
                >
                    <Layer type="line" layout={lineLayout} paint={linePaint}>
                        <Feature coordinates={route} />
                    </Layer>
                    {
                        stops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {/* Check for no stops and filter out old soundwalks with no location property */}
                            {/* Also check for  null geolocations */}
                            {stops.length > 0 && stops[0].message.hasOwnProperty('location') && stops.map((stop: any, index: any) =>
                                (
                                    stop.message.location.lng && <Feature coordinates={[stop.message.location.lng, stop.message.location.lat]}
                                        onClick={() => {
                                            onClickMarker(); setPressStop(stop); setLocationState(stop.message.location);
                                        }} key={index} />
                                )
                            )}
                        </Layer>
                    }
                </Map>
            }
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
