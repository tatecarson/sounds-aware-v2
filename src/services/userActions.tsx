import { LOG_IN, LOG_OUT, UPDATE_AUTH } from "../types/actions";
import { WALLET_TYPE } from "../types/app"
import { AppContext, User } from "../types/app";
import localStorageTest from "../utils/localStorageTest";
import Box from "3box";

const web3Alert = `This website utilizes Web3 technology to manage authentication and decentralized storage. To enable these features please enable cookies for this website in your browser settings.
You will still be able to read articles, however other features will not be available.`;

export const login = ({ state, dispatch }: AppContext) => async (
    walletType: WALLET_TYPE
) => {
    dispatch({ type: UPDATE_AUTH });
    const windowObj = window as any;
    // const walletConnect = walletType === "walletConnect";
    console.log("start auth");
    console.time("finish login");
    try {
        if (!localStorageTest()) {
            window.alert(web3Alert);
            throw new Error("Local storage is not enabled to use 3Box profiles");
        }
        else if (
            typeof window.ethereum === "undefined" &&
            (typeof window.web3 === "undefined" ||
                typeof window.web3.currentProvider === "undefined")
        ) {
            throw new Error("No web3 provider");
        }
        const provider =
            // (walletConnect && windowObj.walletConnect) ||
            windowObj.ethereum ||
            windowObj.web3.currentProvider;
        const walletAddress = (await provider.enable())[0];
        if (!walletAddress) {
            throw new Error("No wallet address found");
        }
        const { spaceName, threadAddress } = state;
        const box = state.box || (await Box.create());
        await box.syncDone;
        console.log("open space", spaceName);
        console.time("finish open space");
        await box.auth([spaceName], {
            address: walletAddress,
            provider,
        });
        const space = await box.openSpace(spaceName);
        console.timeLog("finish open space");
        console.time("finish space sync");
        await space.syncDone;
        console.timeLog("finish space sync");

        // TODO: eventually get rid of this thread but not yet because it has a lot attached to it
        console.log("join thread", threadAddress);
        console.time("finish open thread");
        const thread = await space.joinThreadByAddress(threadAddress, {
            firstModerator: walletAddress
        })
        console.timeLog("finish open thread");
        const userDid3 = thread._user.DID;

        const soundwalks = await thread.getPosts()
        console.log("soundwalks", soundwalks)

        const selectedSoundwalk = await space.public.get('selectedSoundwalk') || "Home"
        console.log("selectedSoundwalk at login", selectedSoundwalk)

        const moderators: string[] = (
            await thread.listModerators()
        ).map((m: string) => m.toLowerCase());

        const { profile } = await Box.profileGraphQL(`{
        profile(id: "${walletAddress}") {
          image
        }
      }`);

        let profileImg = "";
        if (profile && profile.image) {
            profileImg = `${process.env.REACT_APP_IPFS_URL}/${profile.image}`;
        }

        const user: User = {
            walletAddress,
            loggedIn: true,
            loading: false,
            profileImg,
            bookmarksSpace: space,
            selectedSoundwalk,
            selectedSoundwalkThread: "",
            isAdmin: moderators.includes(userDid3),
            did3: userDid3,
        };
        dispatch({
            type: LOG_IN,
            value: {
                box,
                space,
                thread,
                soundwalks,
                user,
                moderators,
            },
        });

        console.timeLog("finish login");
        return user as User;
    } catch (error) {
        console.error(error);
        await logout({ state, dispatch })();
        return { loggedIn: false, loading: false, walletAddress: "" };
    }
};

export const logout = ({ state, dispatch }: AppContext) => async () => {
    dispatch({ type: UPDATE_AUTH });
    const { box } = state;
    if ((window as any).walletConnect) {
        window.walletConnect.close();
    }
    await box.logout();
    dispatch({ type: LOG_OUT });
};