import Box from "3box";
import { AppContext, ConfigFile, AppState } from '../types/app'
import { SET_CONFIG } from '../types/actions'

export const initApp = ({ state, dispatch }: AppContext) => async () => {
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
    // console.log(new)
    dispatch({
        type: SET_CONFIG,
        value: newState,
    });
};