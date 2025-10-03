import { useState } from "react";
import { useRegister } from '../hooks/useRegister'
import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";

const Register = () => {
    const [ first_name, setFirstName ] = useState('')
    const [ last_name, setLastName ] = useState('')
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const [ residence, setResidence ] = useState('')
    const [ employment, setEmployment ] = useState('')
    const [ birthday, setBirthday ] = useState('')
    const [ image, setAvatar ] = useState('')
    const { register, error, isLoading } = useRegister()

    const handleSubmit = async (e) => {
        e.preventDefault()

        await register( 
            first_name, 
            last_name,
            email, 
            password,
            residence,
            employment,
            birthday,
            image
            )
    }

    return (
        <main>
            <section>
                <Container fluid='xl'>
                    <Col md={7}>
                        <Card>
                            <Card.Body>
                                <Card.Title as='h4'>
                                    Register your profile!
                                </Card.Title>
                                <hr />
                                <Form method="post" onSubmit={ handleSubmit }>
                                    <div className="mb-3">
                                        <FormLabel>First Name*</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: John' onChange={(e) => setFirstName(e.target.value)} value={first_name} />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Last Name*</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: Doe' onChange={(e) => setLastName(e.target.value)} value={last_name} />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Your email*</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: abc@email.com' onChange={(e) => setEmail(e.target.value)} value={email} />
                                        <small id='helpId' className='form-text text-muted'>Make sure email you've chosen isn't already used</small>
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Password*</FormLabel>
                                        <input type='password' className='form-control' aria-describedby="helpId" onChange={(e) => setPassword(e.target.value)} value={password} />
                                        <small id='helpId' className='form-text text-muted'>Your password need to include letters, digits with lowercase and uppercase</small>
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Where are you living?:</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: London, UK' onChange={(e) => setResidence(e.target.value)} value={residence} />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>What's your Employment status? (where are you working):</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: Designer, UI' onChange={(e) => setEmployment(e.target.value)} value={employment} />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Your Birthday*</FormLabel>
                                        <input type='text' className='form-control' aria-describedby="helpId" placeholder='example: April 1,1998' onChange={(e) => setBirthday(e.target.value)} value={birthday} />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Add your avatar</FormLabel>
                                        <input type='file' className='form-control' aria-describedby="helpId" onChange={(e) => setAvatar(e.target.value)} value={image} />
                                        <small id='helpId' className='form-text text-muted'>Maximum resolution file 500x500 px</small>
                                    </div>

                                    <div className="mb-3">
                                        <small id="helpId" className="form-text text-muted">* field required</small>
                                    </div>
                                    <Button type='submit' className='btn submit' disabled={isLoading}>Create your profile!</Button>
                                    <div className="mb-3">
                                        { error && <div id="helpId" className="alert alert-danger py-2 mt-3">{ error }</div> }
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Container>
            </section>
        </main>
    );
}
 
export default Register;