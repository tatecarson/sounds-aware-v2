import React, { useState } from 'react';
import { Drawer, ANCHOR } from "baseui/drawer";
import ReactMapboxGl, { Layer, Feature } from 'react-mapbox-gl';
import appContext from "../services/appContext";
import useGeolocation from '@rooks/use-geolocation';

import './Map.css';
import StoppingPlace from '../components/StoppingPlace'

interface MapProps {
    height: string;
}

const MapDisplay = ReactMapboxGl({
    accessToken: "pk.eyJ1IjoidGFjYXJzb24iLCJhIjoiY2tlcmZ2NzlnM2V2aDJzbzdpbzVuOTAyOSJ9.K2Qa_skDVKi93fDCQ93zUg",
    interactive: true
});

const Map: React.FC<MapProps> = ({ height }) => {
    const { state } = React.useContext(appContext);
    const { allStops } = state;
    const [showModal, setShowModal] = useState(false);
    const location: any = useGeolocation()

    const lineLayout = {
        'line-cap': 'round' as 'round',
        'line-join': 'round' as 'round'
    };

    const linePaint = {
        'line-color': '#4790E5',
        'line-width': 12
    }

    const route = [[-91.163, 30.414], [-91.161, 30.414]]

    return (
        <>
            { location &&
                <MapDisplay
                    // eslint-disable-next-line
                    style="mapbox://styles/mapbox/streets-v8"
                    zoom={[11.41]}
                    center={[location.lng, location.lat]}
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
                                allStops.map((walks: any) => walks.map((stop: any, index: any) =>
                                    (
                                        <Feature coordinates={[stop.message.location.lng, stop.message.location.lat]}
                                            onClick={() => { }} key={index} />
                                    )
                                ))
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
                <StoppingPlace stop={'test'}
                    onDismissModal={() => setShowModal(false)}

                />
            </Drawer>
        </>
    );
};

export default Map;
