import Box from "3box";
import { AppContext, ConfigFile, AppState } from '../types/app'
import {
    SET_CONFIG, ADD_SOUNDWALK, GET_SOUNDWALKS, GET_ALL_STOPS, PICK_SOUNDWALK,
    DELETE_SOUNDWALK, ADD_SOUNDWALK_THREAD, REMOVE_SOUNDWALK_STOP, SET_GEOLOCATION
} from '../types/actions'

export const initApp = ({ state, dispatch }: AppContext) => async () => {
    const boxPromise = Box.create();
    const configPromise: Promise<ConfigFile> = fetch(
        `${process.env.PUBLIC_URL}/config.json`
    ).then((res) => res.json());
    const [config, box] = await Promise.all([configPromise, boxPromise]);

    const newState: AppState = {
        ...state,
        ...config,
        box,
    };

    dispatch({
        type: SET_CONFIG,
        value: newState,
    });

};

export const getSoundwalks = async ({ state, dispatch }: AppContext) => {
    const { thread, space } = state;
    console.log("🚀 ~ file: walkActions.tsx ~ line 27 ~ getSoundwalks ~ space", space)
    console.log("🚀 ~ file: walkActions.tsx ~ line 27 ~ getSoundwalks ~ thread", thread)

    let soundwalks = await thread.getPosts()
    console.log("🚀 ~ file: .tsx ~ line 31 ~ getSoundwalks ~ soundwalks", soundwalks)

    dispatch({
        type: GET_SOUNDWALKS,
        value: { soundwalks }
    })
}

export const getAllStops = async ({ state, dispatch }: AppContext) => {
    // get all addresses of soundwalks from state 
    const { soundwalks } = state;
    const soundwalkAddresses = soundwalks.map((soundwalk: any) => soundwalk.message.address)
    console.log("🚀 ~ file: walkActions.tsx ~ line 44 ~ getAllStops ~ soundwalkAddresses", soundwalkAddresses)

    // get all threads in static way - can't post but I think its faster 
    const allWalks = await Promise.all(
        soundwalkAddresses.map(async (a: any) => await Box.getThreadByAddress(a))
    )
    console.log("🚀 ~ file: walkActions.tsx ~ line 49 ~ getAllStops ~ allWalks", allWalks)

    // 1 - filter walks with no stops 
    // 2 - go into each walk and filter out the "first" posts
    // 3 - filter out walks that no have no stops because they only had "first" posts
    const allStops = allWalks.filter((stops: any) => stops.length)
        .map((stop: any) => stop.filter((first: any) => first.message !== "first"))
        .filter(x => x.length)

    console.log("🚀 ~ file: walkActions.tsx ~ line 55 ~ getAllStops ~ allStops", allStops)

    dispatch({
        type: GET_ALL_STOPS,
        value: { allStops }
    })
}

export const addSurvey = ({ state, dispatch }: AppContext) => async (result: any) => {
    const {
        user: { selectedSoundwalk, selectedSoundwalkThread: { thread } }
    } = state;

    await thread.post(Object.assign(result, { name: selectedSoundwalk }))
    const stops = await thread.getPosts()

    dispatch({
        type: ADD_SOUNDWALK_THREAD,
        value: { thread, stops }
    })
}

// postId - id of the previously clicked on post
export const removeSurvey = ({ state, dispatch }: AppContext) => async (postId: any) => {
    const {
        user: { selectedSoundwalkThread: { thread } }
    } = state;

    await thread.deletePost(postId)

    dispatch({
        type: REMOVE_SOUNDWALK_STOP,
        value: postId
    })
}

// TODO: add name max so it doesn't conflict with ID
export const addSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: any, location: any) => {

    const {
        thread,
        space,
        user: { walletAddress },
    } = state;


    if (!space) {
        throw new Error("No space found. Must authenticate");
    }

    // Join new soundwalk when first created
    const soundwalk = await space.joinThread(soundwalkName, { firstModerator: walletAddress, members: false });

    // post to the soundwalk list!
    // center - draw the map from this coordinate 
    await thread.post({ address: soundwalk.address, name: soundwalkName, mapCenter: [location.lat, location.lng] })

    // get what you just posted to add formatted bit to state
    const soundwalks = await thread.getPosts()

    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalks },
    });
}

// FIXME: remove soundwalk by ID also 
// copy the same login thats in the select function 
export const removeSoundwalk = ({ state, dispatch }: AppContext) => async (soundwalkName: any) => {
    const {
        soundwalks,
        thread
    } = state;

    console.log("removeSoundwalk -> soundwalkName", soundwalkName)
    const getWalkbyName = soundwalks.filter((soundwalk: any) => soundwalk.message.name === soundwalkName)
    console.log("removeSoundwalk -> getWalkbyName ", getWalkbyName)
    await thread.deletePost(getWalkbyName[0].postId)

    dispatch({
        type: DELETE_SOUNDWALK,
        value: { soundwalkName },
    });

}

// Selects soundwalk from create and discover page 
export const selectSoundwalk = ({ state, dispatch }: AppContext) => async (postId: any) => {
    const { space, soundwalks } = state;
    let picked;

    // handles selecting by name when adding 
    // FIXME: fix this with jesse, trying to select by ID 
    // hack to tell if its an ID or name
    if (postId.length < 49) {
        picked = soundwalks.filter((item: any) => item.message.name === postId)
    } else {
        // if an id is added in instead of a name
        picked = soundwalks.filter((item: any) => item.postId === postId)
    }

    console.log("🚀 ~ file: walkActions.tsx ~ line 160 ~ selectSoundwalk ~ picked", picked)
    // TODO: is this not working because its another users soundwalk?

    if (picked.length > 0) {
        console.log("sync space")
        const selectedSoundwalkThread = await space.joinThreadByAddress(picked[0].message.address)
        // const publicSoundwalkThread = await Box.getThreadByAddress(picked[0].message.address)
        // console.log("🚀 ~ file: walkActions.tsx ~ line 170 ~ selectSoundwalk ~ publicSoundwalkThread", publicSoundwalkThread)

        console.log("🚀 ~ file: walkActions.tsx ~ line 122 ~ selectSoundwalk ~ selectedSoundwalkThread", selectedSoundwalkThread)
        const soundwalkName = picked[0].message.name
        const stops = await selectedSoundwalkThread.getPosts();
        console.log("🚀 ~ file: walkActions.tsx ~ line 125 ~ selectSoundwalk ~ stops", stops)

        // add to the users state to get back later
        await space.public.set("selectedSoundwalk", postId)

        console.log("🚀 ~ file: walkActions.tsx ~ line 180 ~ selectSoundwalk ~ soundwalkName", soundwalkName)
        dispatch({
            type: PICK_SOUNDWALK,
            value: { soundwalkName }
        })

        dispatch({
            type: ADD_SOUNDWALK_THREAD,
            value: { thread: selectedSoundwalkThread, stops }
        })
    } else {
        // if no match is found still update the state to change the title 
        dispatch({
            type: PICK_SOUNDWALK,
            value: { postId }
        })
    }
}


export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    const {
        thread,
    } = state;

    console.log("state", state)

    const soundwalks = await thread.getPosts()

    dispatch({
        type: ADD_SOUNDWALK,
        value: { soundwalks }
    })
    return soundwalks;
}

export const setGeolocation = ({ dispatch }: AppContext) => async (geolocation: any) => {

    dispatch({
        type: SET_GEOLOCATION,
        value: { geolocation }
    })
}