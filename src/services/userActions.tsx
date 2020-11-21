import { LOG_IN, LOG_OUT, UPDATE_AUTH } from "../types/actions";
import { WALLET_TYPE } from "../types/app"
import { AppContext, User } from "../types/app";
import Box from "3box";
import Fortmatic from 'fortmatic';
import Web3 from 'web3';

export const login = ({ state, dispatch }: AppContext) => async (
    walletType: WALLET_TYPE
) => {
    dispatch({ type: UPDATE_AUTH });
    const windowObj = window as any;
    console.log("start auth");
    console.time("finish login");
    try {

        const fm: any = new Fortmatic('pk_test_2A5919C1DF26C972');

        if (window.ethereum) {
            // Use MetaMask provider
            window.web3 = new Web3(window.ethereum);
        } else {
            // Use Fortmatic provider
            window.web3 = new Web3(fm.getProvider());
        }

        const provider =
            // windowObj.ethereum ||
            windowObj.web3.currentProvider ||
            windowObj.ethereum

        console.log("provider", provider)
        const walletAddress = (await provider.enable())[0];
        console.log(" walletAddress", walletAddress)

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

        console.log("join thread", threadAddress);
        console.time("finish open thread");
        const thread = await space.joinThreadByAddress(threadAddress, {
            firstModerator: walletAddress
        })
        console.timeLog("finish open thread");
        const userDid3 = thread._user.DID;

        // Subscribe if not already
        await space.subscribeThread(threadAddress)

        const subThread = await space.subscribedThreads()

        console.log(`Opened ${thread} of ${userDid3}`)

        console.log(`Subscribed to: ${subThread}`)
        // FIXME: this is not loading on mobile 
        // but strangely i can get them afterwards with getSurvey()
        let soundwalks = await thread.getPosts()
        console.log("soundwalks", soundwalks)
        console.log(`Got ${soundwalks} from ${thread}`)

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