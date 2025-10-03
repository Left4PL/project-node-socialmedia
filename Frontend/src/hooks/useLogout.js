import { useUserContext } from './useUserContext'
import { usePostContext } from './usePostContext'

export const useLogout = () => {
    const { dispatch } = useUserContext()
    const { dispatch: postDispatch } = usePostContext()

    const logout = () => {
        // removing user from localstorage
        localStorage.removeItem('user')

        // dispatch logout action
        dispatch({ type: 'LOGOUT'})
        postDispatch({ type: 'FETCH_POSTS', payload: null})
    }

    return { logout }
}