import React, { useState } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';
import appContext from "../services/appContext";
import './Map.css';
import StoppingPlace from '../components/StoppingPlace'

interface MapProps {
    height: string;
    location: any;
}

const MapDisplay = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});

const Map: React.FC<MapProps> = ({ height, location }) => {
    console.log("🚀 ~ file: Map.tsx ~ line 19 ~ location", location)
    const { state } = React.useContext(appContext);
    const { allStops } = state;
    const [showModal, setShowModal] = useState(false);
    const [pressStop, setPressStop] = useState()
    const [locationState, setLocationState] = useState(location);
    const [zoom, setZoom] = useState(11)
    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = [[-91.163, 30.414], [-91.161, 30.414]]

    const filterStops = allStops.map((x: any) => x.filter((y: any) => y.message.hasOwnProperty('name'))).filter((x: any) => x.length)[0]
    console.log("🚀 ~ file: Map.tsx ~ line 39 ~ filterStops", filterStops)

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
                    <Layer type="line" layout={lineLayout} paint={linePaint}>
                        <Feature coordinates={route} />
                    </Layer>
                    {
                        allStops && <Layer type="symbol" id="marker" layout={{ 'icon-image': 'marker-15' }}>
                            {
                                filterStops.length && filterStops.map((walks: any, index: any) =>
                                    <Feature coordinates={[walks.message.location.lng, walks.message.location.lat]}
                                        onClick={() => { setShowModal(true); setPressStop(walks); setZoom(14); setLocationState(walks.message.location); console.log(walks) }} key={index} />
                                )
                            }
                        </Layer>
                    }
                </MapDisplay>}
            <Drawer
                isOpen={showModal}
                autoFocus
                onClose={() => setShowModal(false)}
                anchor={ANCHOR.bottom}
            >
                <StoppingPlace stop={pressStop}
                    onDismissModal={() => setShowModal(false)}

                />
            </Drawer>
        </>
    );

};

export default Map;
