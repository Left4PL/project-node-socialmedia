import { useState } from "react"
import { useUserContext } from "./useUserContext"

export const useRegister = () => {
    const [ error, setError ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(null)
    const { dispatch } = useUserContext()

    const register = async (
            first_name,
            last_name,
            email,
            password,
            residence,
            employment,
            birthday,
            image,
            ) => {
        setIsLoading(true)
        setError(null)

        const response = await fetch('http://localhost:4000/api/user/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                first_name,
                last_name,
                email,
                password,
                residence,
                employment,
                birthday,
                image,
            })
        })
        const json = await response.json()

        if(!response.ok)
        {
            setIsLoading(false)
            setError(json.error)
        }
        if(response.ok)
        {
            // save the user to local storage
            localStorage.setItem('user', JSON.stringify(json))

            // update to userContext
            dispatch({ type: 'LOGIN', payload: json })

            setIsLoading(false)
        }
    }
    return { register, isLoading, error }
}