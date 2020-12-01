import { BlogPost } from "./app";

export const SET_CONFIG = "SET_CONFIG";
export const UPDATE_AUTH = "UPDATE_AUTH";
export const LOG_IN = "LOG_IN";
export const LOG_OUT = "LOG_OUT";
export const ADD_POST = "ADD_POST";
export const ADD_SOUNDWALK = "ADD_SOUNDWALK";
export const GET_SOUNDWALKS = "GET_SOUNDWALKS";
export const PICK_SOUNDWALK = "PICK_SOUNDWALK";
export const GET_ALL_STOPS = "GET_ALL_STOPS "
export const ADD_SOUNDWALK_THREAD = "ADD_SOUNDWALK_THREAD";
export const REMOVE_SOUNDWALK_STOP = "REMOVE_SOUNDWALK_STOP"
export const DELETE_SOUNDWALK = "DELETE_SOUNDWALK";
export const SET_POSTS = "SET_POSTS";
export const SET_MODERATORS = "SET_MODERATORS";
export const SET_MODERATOR_NAMES = "SET_MODERATOR_NAMES";

export type ActionTypes =
    | typeof SET_CONFIG
    | typeof UPDATE_AUTH
    | typeof LOG_IN
    | typeof LOG_OUT
    | typeof ADD_POST
    | typeof ADD_SOUNDWALK
    | typeof PICK_SOUNDWALK
    | typeof GET_SOUNDWALKS
    | typeof GET_ALL_STOPS
    | typeof SET_POSTS
    | typeof DELETE_SOUNDWALK
    | typeof ADD_SOUNDWALK_THREAD
    | typeof REMOVE_SOUNDWALK_STOP
    | typeof SET_MODERATORS
    | typeof SET_MODERATOR_NAMES;

export interface AppAction {
    type: ActionTypes;
    value?: BlogPost | any; // todo: improve
}