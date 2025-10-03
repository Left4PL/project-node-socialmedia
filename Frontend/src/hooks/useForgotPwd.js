import { useState } from  "react";
import { useUserContext } from "./useUserContext";

export const useForgotPwd = () => {
    const [ error, setError ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(null)
    const { dispatch } = useUserContext()

    const sendpwdrequest = async( email ) => {
        setIsLoading(true)
        setError(null)

        const response = await fetch('http://localhost:4000/api/user/reset', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ email })
        })
        const json = await response.json()

        if(!response.ok)
        {
            setIsLoading(false)
            setError(json.error)
        }
        if(response.ok)
        {
            setError(null)
            dispatch({ type: 'LOGIN', payload: json })
            setIsLoading(false)
        }
    }
    return { sendpwdrequest, isLoading, error }
}