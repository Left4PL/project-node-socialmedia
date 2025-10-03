import { createContext, useReducer } from 'react'

export const PostContext = createContext();

export const postsReducer = (state, action) => {
    switch (action.type) {
        case 'FETCH_POSTS':
            return { 
                posts: action.payload
            }
        case 'CREATE_POST':
            return {
                posts: [ ...state.posts, action.payload ]
            }
        case 'DELETE_POST':
            return {
                posts: state.posts.filter((p) => p._id !== action.payload)
            }
        default: return state
    }
}

export const PostsContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(postsReducer, {
        posts: null
    });

    return (
        <PostContext.Provider value={{ ...state, dispatch }}>
            { children }
        </PostContext.Provider>
    )
}