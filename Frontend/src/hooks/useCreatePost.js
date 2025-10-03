import { useState } from 'react';
import { usePostContext } from './usePostContext';
import { useUserContext } from "../hooks/useUserContext"

export const useCreatePost = () => {
    const [ error, setError ] = useState(null);
    const [ isLoading, setIsLoading ] = useState(null);
    const [ emptyFields, setEmptyFields ] = useState([])
    const { dispatch } = usePostContext();
    const { user } = useUserContext()

    const createPost = async ( title, content, image ) => {
        setIsLoading(true)
        setError(null)
        
        if(!user) {
            setError('You must be logged in')
            return
        }

        const response = await fetch('http://localhost:4000/api/posts/create', {
            method: 'POST',
            body: JSON.stringify({
                title,
                content,
                image
            }),
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            }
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
            setIsLoading(false)
            console.log('post added', json)
            dispatch({ type: 'FETCH_POSTS', payload: json })
        }
    }
    return { createPost, emptyFields, isLoading, error }
}