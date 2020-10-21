import Box from "3box";
import { AppContext, ConfigFile, AppState, BlogPost } from '../types/app'
import { SET_CONFIG, ADD_POST } from '../types/actions'

export const initApp = ({ state, dispatch }: AppContext) => async () => {
    console.log("initApp -> dispatch", dispatch)
    console.log("initApp -> state", state)
    const boxPromise = Box.create();
    const configPromise: Promise<ConfigFile> = fetch(
        `${process.env.PUBLIC_URL}/config.json`
    ).then((res) => res.json());
    const [config, box] = await Promise.all([configPromise, boxPromise]);

    // const { primary, secondary, background } = config.theme;
    // const theme = createTheme(primary, secondary, background);
    const newState: AppState = {
        ...state,
        ...config,
        //   theme,
        box,
    };
    console.log("initApp -> newState", newState)

    dispatch({
        type: SET_CONFIG,
        value: newState,
    });
};

const msToSec = (a: number) => (a - (a % 1000)) / 1000;

export const addSurvey = ({ state, dispatch }: AppContext) => async () => {
    const {
        space,
        user: { isAdmin },
    } = state;
    console.log(state)
    const timestamp = msToSec(new Date().getTime());

    if (!space) {
        throw new Error("No space found. Must authenticate");
    }
    if (!isAdmin) {
        throw new Error("Not admin user");
    }

    await space.private.set("drafts", JSON.stringify({ "countries": "American Samoa" }));
};

export const getSurvey = ({ state, dispatch }: AppContext) => async () => {
    const {
        space,
        user: { isAdmin },
    } = state;
    console.log(state)
    const timestamp = msToSec(new Date().getTime());

    if (!space) {
        throw new Error("No space found. Must authenticate");
    }
    // if (!isAdmin) {
    //     throw new Error("Not admin user");
    // }

    const draft = await space.private.get("drafts");
    console.log(JSON.parse(draft))
};
