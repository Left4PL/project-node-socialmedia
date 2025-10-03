import { Button,Col, Card, Container, Form, FormLabel } from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { useCreatePost } from '../hooks/useCreatePost'
import { useNavigate } from "react-router-dom";

// components
// import { useEffect, useState } from "react";
import NavBar from '../components/Navbar'
import Footer from '../components/Footer'
const CreatePost = () => {
    const [ title, setTitle ] = useState('')
    const [ content, setContent ] = useState('')
    const [ image, setAttachment ] = useState('')
    // const [ emptyFields, setEmptyFields] = useState([])
    const { createPost, emptyFields, error, isLoading } = useCreatePost()
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        await createPost(title, content, image)
        navigate('/')
    }

    return (
        <main>
            <header>
                <NavBar />
            </header>
            <section>
                <Container fluid="xl">
                    <Col md={7}>
                        <Card>
                            <Card.Body>
                                <Card.Title as='h4'>Create a post</Card.Title>
                                    <hr />
                                        <Form method="POST" onSubmit={ handleSubmit }>
                                        <div className="mb-3">
                                                <FormLabel>Title</FormLabel>
                                                <input 
                                                    type='text' 
                                                    onChange={(e) => setTitle(e.target.value)}
                                                    className={emptyFields.includes('title') ? 'error': ''}
                                                    value={title}
                                                />
                                            </div>
                                            <div className="mb-3">
                                                <FormLabel>Content</FormLabel>
                                                <textarea 
                                                    cols='66' 
                                                    onChange={(e) => setContent(e.target.value)}
                                                    className={emptyFields.includes('content') ? 'error' : ''}
                                                    value={content}>
                                                    </textarea>
                                            </div>
                                            <div className="mb-3">
                                                <FormLabel>Attachment</FormLabel>
                                                <input
                                                    type='file'
                                                    onChange={(e) => setAttachment(e.target.value)}
                                                    value={image}
                                                />
                                            </div>
                                            <Button type='submit' disabled={ isLoading } className='btn submit'>Create</Button>
                                            { error && <div className="alert alert-danger py-2 mt-3">{error}</div>}
                                        </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Container>   
            </section> 
            <footer>
                <Footer />
            </footer>
        </main>
    )
}

export default CreatePost