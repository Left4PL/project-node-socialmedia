import { createContext, useReducer } from "react";

export const UserContext = createContext();

export const userReducer = (state, action) => {
    switch (action.type) {
        case 'SET_USER':
            return {
                userInfo: action.payload
            }
        case 'CREATE_USER':
            return {
                userInfo: [action.payload, ...state.userInfo]
            }
        case 'DELETE_USER':
            return {
                userInfo: state.workouts.filter((u) => u._id !== action.payload._id)
            }
        default:
            return state
    }
}

export const UserContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(userReducer, {
        userInfo: null
    });

    return (
        <UserContext.Provider value={{...state, dispatch}}>
            { children }
        </UserContext.Provider>
    )
}