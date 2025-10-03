import { useState } from "react";
import { useUserContext } from "./useUserContext";
import bcrypt from "bcryptjs";

export const useResetPwd = () => {
    const [ error, setError ] = useState(null)
    const [ isLoading, setIsLoading ] = useState(null)
    const { dispatch } = useUserContext()
    const { user } = useUserContext()

    const resetpwd = async( password ) => {
        setIsLoading(true)
        setError(null)

        bcrypt.genSalt(10, function( err, salt ) {
            bcrypt.hash(password, salt, function (err, hash) {
                const response = fetch(`http://localhost:4000/update/${ user._id }`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json'},
                    body: JSON.stringify([{ hash }])
                })
                const json = response.json()
        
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
            })
        })
    }  
    return{ resetpwd, isLoading, error }
}