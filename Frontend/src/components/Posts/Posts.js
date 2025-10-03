import { useEffect } from "react";
import { usePostContext } from '../../hooks/usePostContext'
import { useUserContext } from '../../hooks/useUserContext'

// components
import SinglePost from "./SinglePost";

const Posts = () => {
    const { posts, dispatch } = usePostContext()
    const { user } = useUserContext()

    useEffect(() => {
        const fetchPostsFeed = async () => {
            const response = await fetch('http://localhost:4000/api/posts/', {
                headers: {
                    'Authorization': `Bearer ${user.token}`
                }
            })
            const json = await response.json()

            if (response.ok) 
            {
                dispatch({ type: 'FETCH_POSTS', payload: json})
            }
        }

        if (user) {
            fetchPostsFeed()
        }


    }, [dispatch, user])

    return (  
        <article>
            { posts && posts.posts?.map((post) => (
                <SinglePost key={post._id} post={post} />
            ))}
        </article>
    );
}
 
export default Posts;