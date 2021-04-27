import './Play.css';

import { Filter, Listener, Loop, NoiseSynth, Panner3D, PitchShift, Player, Sampler, Transport, start } from "tone";
import { IonBackButton, IonButtons, IonContent, IonHeader, IonPage, IonTitle, IonToolbar, useIonViewDidEnter, useIonViewDidLeave, useIonViewWillEnter, useIonViewWillLeave } from '@ionic/react';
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
import getCompassDirection from 'geolib/es/getCompassDirection';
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
  const Util = Srl.Utility;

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
        let compass = getCompassDirection({ lat, lng }, closestStop)
        console.log(compass)

        Listener.positionZ.value = distance

        // "S" | "W" | "NNE" | "NE" | "ENE" | "E" | "ESE" | "SE" | "SSE" | "SSW" | "SW" | "WSW" | "WNW" | "NW" | "NNW" | "N"
        let positionOffset = 0
        if (compass === 'E' || compass === "NNE" || compass === "NE" || compass === "ENE" || compass === "ESE" || compass === "SE" || "SSE") {
          console.log('number should be negative')
          Listener.positionX.value = -distance + positionOffset
        } else if (compass === 'W' || compass === "SSW" || compass === "SW" || compass === "WSW" || compass === "WNW" || compass === "NW" || compass === "NNW") {
          console.log('number should be positive')
          Listener.positionX.value = distance + positionOffset
        } 
        console.log(Listener.positionX.value)

        console.log("🚀 ~ file: Play.tsx ~ line 88 ~ useEffect ~ distance", distance)
        // get the whole closest stop
        const wholeClostestStop = stops.filter(stop => stop.message.location === closestStop)
        console.log("🚀 ~ file: Play.tsx ~ line 93 ~ useEffect ~ wholeClostestStop", wholeClostestStop)
        // get the survey results and filter out the name and location, leaving just the numbers
        const surveyResults = Object.values(wholeClostestStop[0].message).filter(x => parseFloat(x))
        console.log("🚀 ~ file: Play.tsx ~ line 97 ~ useEffect ~ surveyResults", surveyResults)

       
        const surveyAverage = Nexus.average(surveyResults)
        setAverage(surveyAverage)

        // TODO: set these averages to play samples 
        // get average of quiet, tranquil, calm, natural, biodiverse 
        setRustleAverage(Nexus.average(surveyResults.slice(0, 5)))
        // setRustleAverage(surveyAverage)

        // alone, accessible,safe 
        setWavesAverage(Nexus.average(surveyResults.slice(6, 9)))
        // setWavesAverage(surveyAverage)
        // improve energy, concentrate, tension, become yourself

        // set new chord
        const pickChordbyAverage = Math.round(surveyAverage)
        setChord(chords[pickChordbyAverage])

        const density = Util.map(surveyAverage,
          1,
          7,
          1,
          0.04
        );

        event1.current.probability = density
        event2.current.probability = density

        const durations = Util.map(
          surveyAverage,
          1,
          7,
          0.2,
          1.4
        );

        seq1.durSeq.values = Util.mul(seq1.durSeq.values, [durations])
        seq2.durSeq.values = Util.mul(seq2.durSeq.values, [durations])
      } else {
        // silence?
        Listener.positionX.value = -2000
      }
    }
  }, [locationState])

  useEffect(() => {

    // NOTE: still feeds back with this setting 
    panner.current = new Panner3D({
      panningModel: "HRTF",
      distanceModel: "linear",
      maxDistance: 150,
      refDistance: 1,
      rolloffFactor: 10,
      coneInnerAngle: 40,
      coneOuterAngle: 50,
      coneOuterGain: 0.4,
    }).toDestination();

    Listener.positionX.value = -20000

    // reverb.current = new Freeverb({
    //   roomSize: 0.7,
    //   dampening: 4300,
    //   wet: 0.5,
    // }).toDestination()
    // .connect(panner.current);

    let urls = {
      A4: "sus_A4_r01_main.wav",
      "A#5": "sus_A_sharp_5_r01_main.wav",
      "A#3": "sus_A_sharp_3_r01_main.wav",
      C3: "sus_C3_r01_main.wav",
      C4: "sus_C4_r01_main.wav",
      C5: "sus_C5_r01_main.wav",
      D3: "sus_D3_r01_main.wav",
      D4: "sus_D4_r01_main.wav",
      D5: "sus_D5_r01_main.wav",
      E3: "sus_E3_r01_main.wav",
      E4: "sus_E4_r01_main.wav",
      E5: "sus_E5_r01_main.wav",
      "F#3": "sus_F_sharp_3_r01_main.wav",
      "F#4": "sus_F_sharp_4_r01_main.wav",
      "F#5": "sus_F_sharp_5_r01_main.wav",
      "G#3": "sus_G_sharp_3_r01_main.wav",
      "G#4": "sus_G_sharp_4_r01_main.wav",
      "G#5": "sus_G_sharp_5_r01_main.wav",
    };

    sampler.current = new Sampler({
      urls,
      baseUrl: "../assets/hand-chimes/",
      // onload: () => setLoaded(true),
    }).connect(panner.current)
    // .connect(reverb.current);

    sampler.current.attack = 0.5;
    sampler2.current = new Sampler({
      urls,
      baseUrl: "../assets/hand-chimes/",
      onload: () => console.log("buffers 2 loaded!"),
    }).connect(panner.current)
    sampler2.current.attack = 0.5;

    highpass.current = new Filter(1800, 'highpass')
    lowpass.current = new Filter(500, "lowpass")

    highpass2.current = new Filter(1800, 'highpass')
    lowpass2.current = new Filter(500, "lowpass")

    // bandpass.current = new Filter()
    // bandpass.current.set({
    //   cutoff: 2000,
    //   type: "peaking",
    //   gain: 25,
    //   Q: 21
    // })
    pitchShift.current = new PitchShift({
      "pitch": 5,
      "windowSize": 0.04,
      "delayTime": 0.03,
      "feedback": 0.5,
      "wet": 0.5
    })

    wind.current = new NoiseSynth({
      "noise": {
        "type": "pink",
        "playbackRate": 0.1,
        "volume": -10
      },
      "envelope": {
        "attack": 2,
        "decay": 2,
        "sustain": 0.5,
        "release": 3
      }
    }).chain( pitchShift.current, lowpass.current, highpass.current, panner.current )
 

    wind.current.chain(pitchShift.current, lowpass2.current, highpass2.current, panner.current)

    highpass2.current.gain.value = -10

    // source - https://freesound.org/people/le_abbaye_Noirlac/sounds/129428/
    leavesRuslting.current = new Player("../assets/rustlingLeaves.mp3").connect(panner.current)
    leavesRuslting.current.autostart = true;
    leavesRuslting.current.volume.value = -60;

    // source - "Ambience, Seaside Waves, Close, A.wav" by InspectorJ (www.jshaw.co.uk) of Freesound.org
    // https://freesound.org/people/InspectorJ/sounds/400632/
    waves.current = new Player("../assets/waves.mp3").connect(panner.current)
    // testing with this off to see if its the problem
    waves.current.autostart = true;
    waves.current.volume.value = -60;


  }, [])

  // NOTE: this is in a separate useEffect so it can respond to the chord change
  // without refreshing the samples above 
  // TODO: more testing of this
  // also how do the volume changes here interact with the map panner below?
  useEffect(() => {
    console.log(seq1.rSeq.values)
    let windTriggered = false;
    event1.current = new Loop((time) => {

      let freq = seq1.freqSeq.next();

      // round to a wt-tuning
      let transFreq = findClosest(chord, freq);

      if (seq1.rSeq.next() > 2) {
        sampler.current.attack = Nexus.pick(0.5, 1, 1.5, 2, 2.5, 3);
        sampler.current.release = Nexus.pick(1, 1.5, 2, 2.5, 3);
      } else {
        sampler.current.release = 1;
      }

      // trigger the wind all the time 
      if (!windTriggered) {
        wind.current.triggerAttack()
        console.log('wind trigger attack 1')
        windTriggered = true;
      }

      // Trigger the wind attack when the interval is fast but only once until the next release
      if (event1.current.interval < 3) {
        // fast intervals
        highpass.current.frequency.rampTo(
          Math.random() * 4000 + 500,
          event1.current.interval
        );

        lowpass.current.frequency.rampTo(
          Math.random() * 4000 + 500,
          event1.current.interval
        );
        wind.current.volume.rampTo(Nexus.scale(average, 1, 7, -4, -7), event1.current.interval)
        // windTriggered = true;
      } else if (event1.current.interval > 3) {
        // slower intervals 
        wind.current.volume.rampTo(-12, event1.current.interval)

        console.log('wind release')
        windTriggered = false;
      }

      // wind distortion 
      pitchShift.current.wet.value = Nexus.scale(average, 1, 7, 0.7, 0)
      pitchShift.current.pitch = Nexus.scale(average, 1, 7, 6, 1)

      // this should change even if the wind hasn't released
      pitchShift.current.windowSize = Nexus.pick(0.1, 0.04, 0.05)
      pitchShift.current.feedback.rampTo(Nexus.pick(0.2, 0.4), event1.current.interval)


      // divide here so it doesn't break it
      sampler.current.triggerAttackRelease(transFreq / 2, seq1.durSeq.next(), time + wind.current.envelope.attack, seq1.vSeq.next());

      // trigger background samples 
      leavesRuslting.current.volume.rampTo(Nexus.pick(Nexus.scale(rustleAverage, 1, 7, -60, -3), -60), event1.current.interval)

      event1.current.interval = seq1.rSeq.next();
    })


    event2.current = new Loop((time) => {
      let freq = seq2.freqSeq.next();

      let transFreq = findClosest(chord, freq);

      // console.log(`freq: ${freq} transFreq: ${transFreq}`);

      if (seq2.rSeq.next() > 2) {
        sampler2.current.attack = Nexus.pick(0.5, 1, 1.5, 2, 2.5, 3);
        sampler2.current.release = Nexus.pick(1, 1.5, 2, 2.5, 3);
      } else {
        sampler2.current.release = 1;
      }

      // turn down the second signal 
      if (event1.current.interval < 3 && !windTriggered) {
        // fast intervals

        console.log('wind attack event 2')

        highpass2.current.frequency.rampTo(
          Math.random() * 4000 + 500,
          event2.current.interval
        );
        lowpass2.current.frequency.rampTo(
          Math.random() * 4000 + 500,
          event2.current.interval
        );
        windTriggered = true;
      } else if (event1.current.interval > 3) {
        // slower intervals 
        // wind.current.volume.rampTo(-10, 2)
        console.log('wind release')
        windTriggered = false
      }

      sampler2.current.triggerAttackRelease(transFreq, seq2.durSeq.next(), time, seq2.vSeq.next());
      waves.current.volume.rampTo(Nexus.pick(Nexus.scale(wavesAverage, 1, 7, -60, -15), -60), event2.current.interval)

      event2.current.interval = seq2.rSeq.next();
    })

    event1.current.humanize = true;
    event2.current.humanize = true;
  }, [chord, average, rustleAverage, wavesAverage])

  // TODO: add bit that makes it start on mobile 
  const startTransport = async () => {
    if (Transport.state !== "started") {
      console.log("started");
      await start()
      Transport.start("+0.1");
      Transport.bpm.value = 150;
      event1.current.start()
      event2.current.start()
    }
  }

  const stop = () => {
    if (Transport.state === 'started') {
      wind.current.triggerRelease()
      leavesRuslting.current.volume.value = -60;
      waves.current.volume.value = -60;
      event1.current.stop()
      event2.current.stop()
      Transport.stop();
    }
  }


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
        stop={stop}
        start={startTransport}
        rangeValue={rangeValue}
        setRangeValue={setRangeValue}
      ></PlayBar>
    </IonPage>
  );
};

export default Play
