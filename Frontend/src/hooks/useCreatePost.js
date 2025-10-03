import { useState } from 'react';
import { usePostContext } from './usePostContext';
import { useUserContext } from "../hooks/useUserContext"

export const useCreatePost = () => {
    const [ error, setError ] = useState(null);
    const [ isLoading, setIsLoading ] = useState(null);
    const [ emptyFields, setEmptyFields ] = useState([])
    const { dispatch } = usePostContext();
    const { user } = useUserContext()

    const createPost = async ( title, content, attachment ) => {
        setIsLoading(true)
        setError(null)

        const response = await fetch('http://localhost:4000/api/posts/create', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            },
            body: JSON.stringify({
                title,
                content,
                attachment
            })
        })
        const json = await response.json()

        if(!response.ok)
        {
            setIsLoading(false)
            setError(json.error)
            setEmptyFields(json.emptyFields)
        }
        if(response.ok)
        {
            setError(null)
            setEmptyFields([])
            console.log('post added', json)
            dispatch({ type: 'CREATE_POST', payload: json })
        }
    }
    return { createPost, isLoading, error }
}