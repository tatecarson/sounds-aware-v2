# Sounds Aware v2

A mobile web app for making and sharing soundwalks. You stop at places along a walk and rate how restorative each one feels. When someone else takes the walk, those ratings shape the sound they hear.

I designed and built it in 2020–21 for my PhD dissertation at Louisiana State University. About ten friends and colleagues used it; COVID-19 limited wider testing.

## How it works
- **Location:** the phone's GPS finds the nearest stop, and stops appear on a Mapbox map.
- **Survey:** each stop asks questions based on the Perceived Restorativeness Soundscape Scale.
- **Sound:** the average rating sets the chords and the level of wind, leaves and waves. Distance from the stop changes the loudness. Built with Tone.js.
- **Data:** walks and answers were stored with 3Box, a decentralized system meant to keep people in control of their own data.

**Built with:** TypeScript, React, Ionic, Mapbox, Tone.js, SurveyJS, 3Box

## Status
This is an archive of the 2021 version. It no longer runs, because the services it used for accounts and storage (Portis and 3Box) have shut down.

The [first version](https://github.com/tatecarson/sounds-aware) (2019) used machine learning to detect human-made noise.

## Sound credits
- Hand chimes: [Versilian Community Sample Library](https://github.com/sgossner/VCSL), CC0
- Leaves: ["Tree Rustle 2"](https://freesound.org/people/le_abbaye_Noirlac/sounds/129428/) by le_abbaye_Noirlac, CC BY 3.0, converted to MP3
- Waves: ["Ambience, Seaside Waves, Close, A"](https://freesound.org/people/InspectorJ/sounds/400632/) by InspectorJ (www.jshaw.co.uk), CC BY 4.0, converted to MP3
