import { AppState } from "../types/app";

import {
    AppAction, LOG_IN, SET_CONFIG, UPDATE_AUTH, LOG_OUT, ADD_SOUNDWALK,
    PICK_SOUNDWALK, DELETE_SOUNDWALK, ADD_SOUNDWALK_THREAD, REMOVE_SOUNDWALK_STOP
} from "../types/actions"

const appReducer = (state: AppState, action: AppAction) => {
    switch (action.type) {
        case SET_CONFIG: {
            return { ...state, ...action.value } as AppState;
        }
        case UPDATE_AUTH: {
            return { ...state, user: { ...state.user, loading: true } } as AppState;
        }
        case LOG_IN: {
            const { user, thread, space, box, moderators, soundwalks } = action.value;
            return { ...state, user, thread, space, box, moderators, soundwalks } as AppState;
        }
        case LOG_OUT: {
            return {
                ...state,
                user: {
                    loggedIn: false,
                    loading: false,
                },
                thread: null,
                space: null,
                box: null,
            } as AppState;
        }

        case ADD_SOUNDWALK: {
            const { soundwalks } = action.value

            return { ...state, soundwalks } as AppState;
        }




        case PICK_SOUNDWALK: {
            const soundwalk = action.value.soundwalkName;
            return { ...state, user: { ...state.user, selectedSoundwalk: soundwalk } } as AppState;
        }
        case ADD_SOUNDWALK_THREAD: {
            // add stop and thread when adding survey stop 
            const { thread, stops } = action.value;
            return { ...state, user: { ...state.user, selectedSoundwalkThread: { thread, stops } } } as AppState;
        }

        case REMOVE_SOUNDWALK_STOP: {
            const { user: { selectedSoundwalkThread: { stops } } } = state
            const postId = action.value;
            console.log("appReducer -> stops", stops)

            const getStopIndexById = stops.map((stop: any) => stop.postId === postId)

            const indexOfId = getStopIndexById.indexOf(true)

            const removed = stops.splice(indexOfId, 1)

            return { ...state, stops } as AppState;
        }
        case DELETE_SOUNDWALK: {
            const soundwalks = state.soundwalks || []
            const { soundwalkName } = action.value

            // return an array of true false values where the walk is true
            const getWalkbyName = soundwalks.map((soundwalk: any) => soundwalk.message.name === soundwalkName)

            // get the index of that true walk 
            const indexOfName = getWalkbyName.indexOf(true)

            // remove that index from the original state array 
            const removed = soundwalks.splice(indexOfName, 1)


            return { ...state, soundwalks } as AppState;
        }
        //   case ADD_POST: {
        //     const posts = state.posts || [];
        //     posts.unshift(action.value.post);
        //     return { ...state, posts } as AppState;
        //   }
        //   case SET_POSTS: {
        //     return { ...state, posts: action.value.posts } as AppState;
        //   }
        //   case DELETE_POST: {
        //     const { postId } = action.value;
        //     const index = state.posts?.findIndex(
        //       (post) => post.threadData?.postId === postId
        //     );
        //     let posts = state.posts ? [...state.posts] : [];
        //     if (typeof index !== "undefined" && index > -1) {
        //       posts.splice(index, 1);
        //     }

        //     return { ...state, posts } as AppState;
        //   }
        //   case SET_MODERATORS: {
        //     const { moderators } = action.value;
        //     return { ...state, moderators } as AppState;
        //   }
        //   case SET_MODERATOR_NAMES: {
        //     const { moderatorNames } = action.value;
        //     return { ...state, moderatorNames } as AppState;
        //   }
        default:
            throw new Error();
    }
};

export default appReducer;
