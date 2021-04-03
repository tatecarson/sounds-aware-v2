import './Play.css';

import { Filter, Freeverb, Listener, Loop, NoiseSynth, Panner3D, PitchShift, Player, Sampler, Transport, now, start } from "tone";
import { IonBackButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import React, { useEffect, useRef, useState } from 'react';
import {
  chords,
  gamelanChord,
  seq1,
  seq2
} from '../components/sampler/chords'

import CreateSoundwalkMap from "../components/CreateSoundwalkMap"
import Nexus from "nexusui";
import PlayBar from '../components/PlayBar'
import Srl from "total-serialism";
import appContext from "../services/appContext";
import { findClosest } from '../utils/music'
import findNearest from 'geolib/es/findNearest'
// import getCompassDirection from 'geolib/es/getCompassDirection';
import getDistance from 'geolib/es/getDistance';
import { hideTabs } from '../utils/tabs'
import useGeolocation from '@rooks/use-geolocation';

const Play: React.FC = () => {
  const { state } = React.useContext(appContext);
  const [showModal, setShowModal] = useState(false);
  const [showMySoundwalks, setShowMySoundwalks] = useState(false);
  const [showStoppingPlace, setShowStoppingPlace] = useState(false);;
  const [locationState, setLocationState] = useState(null);


  // Playbar state 
  const [rangeValue, setRangeValue] = useState(0);
  const [playValue, setPlayValue] = useState(true);

  // sound state
  const [chord, setChord] = useState(gamelanChord)
  const [average, setAverage] = useState(1)
  const [rustleAverage, setRustleAverage] = useState(1)
  const [wavesAverage, setWavesAverage] = useState(1)
  const sampler: any = useRef(null);
  const sampler2: any = useRef(null)
  const leavesRuslting: any = useRef(null)
  const waves: any = useRef(null)
  const wind: any = useRef(null);
  const event1: any = useRef(null)
  const event2: any = useRef(null)
  const reverb: any = useRef(null)
  const panner: any = useRef(null)
  const highpass: any = useRef(null)
  const lowpass: any = useRef(null)
  const highpass2: any = useRef(null)
  const lowpass2: any = useRef(null)
  const bandpass: any = useRef(null)
  const pitchShift: any = useRef(null)

  const { user: { selectedSoundwalk } } = state
  const { user: { selectedSoundwalkThread: { stops } } } = state
  const location: any = useGeolocation()

  const title = typeof selectedSoundwalk == "string" ? selectedSoundwalk : 'Choose a soundwalk'

  useEffect(() => hideTabs())

  useEffect(() => {
    //  set before the user has clicked the location button
    if (location) {
      setLocationState(location)
    }


  }, [location])

  useEffect(() => {
    // does the location state update when you move? 
    if (locationState) {
      // @ts-ignore
      const { lng, lat } = locationState

      // get the stop that is closest to the current location 
      let listOfStopLocations: any = []
      stops.forEach(stop => listOfStopLocations.push(stop.message.location))
      console.log(listOfStopLocations)
      const closestStop = findNearest({ latitude: lat, longitude: lng }, listOfStopLocations)
      console.log("🚀 ~ file: Play.tsx ~ line 84 ~ useEffect ~ closestStop", closestStop)

      const distance = getDistance({ latitude: lat, longitude: lng }, closestStop)
      // do something only if the distance from the closest stop is less than 100 meters
      if (distance < 100) {
        console.log("🚀 ~ file: Play.tsx ~ line 88 ~ useEffect ~ distance", distance)
        // get the whole closest stop
        const wholeClostestStop = stops.filter(stop => stop.message.location === closestStop)
        console.log("🚀 ~ file: Play.tsx ~ line 93 ~ useEffect ~ wholeClostestStop", wholeClostestStop)

      }
    }

    // const surveyAverage = Nexus.average(Object.values(result.data));
    // const surveyAverage = 6;
    // setAverage(surveyAverage)
  }, [locationState])
  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>{title ?? "Choose a Soundwalk"}</IonTitle>
          <IonButtons>
            <IonBackButton defaultHref="discover"></IonBackButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>

        <CreateSoundwalkMap
          height="100vh"
          showModal={showModal}
          setShowModal={setShowModal}
          showMySoundwalks={showMySoundwalks}
          setShowMySoundwalks={setShowMySoundwalks}
          showStoppingPlace={showStoppingPlace}
          setShowStoppingPlace={setShowStoppingPlace}
          location={location}
          locationState={locationState}
          setLocationState={setLocationState}
        ></CreateSoundwalkMap>
      </IonContent>
      <PlayBar
        rangeValue={rangeValue}
        setRangeValue={setRangeValue}
        playValue={playValue}
        setPlayValue={setPlayValue}
      ></PlayBar>
    </IonPage>
  );
};

export default Play
