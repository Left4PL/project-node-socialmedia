import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";
import { useLogin } from '../hooks/useLogin'
import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
    const [ email, setEmail ] = useState('')
    const [ password, setPassword ] = useState('')
    const { login, error, isLoading } = useLogin()

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        await login( email, password )
    }

    return (
    <main className="pt-5">
        <section>
            <Container fluid='xl'>
                <Col md={7}>
                    <Card>
                        <Card.Body>
                            <Card.Title as='h4'>Login</Card.Title>
                            <hr />
                            <Form method="POST" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <FormLabel>Email</FormLabel>
                                    <input type="email" className='form-control' name="" id="" aria-describedby="emailHelpId" placeholder="example: abc@email.com" onChange={(e) => setEmail(e.target.value)} value={email} />
                                </div>
                                <div className="mb-3">
                                    <FormLabel>Password</FormLabel>
                                    <input type="password" className='form-control' name="" id="" onChange={(e) => setPassword(e.target.value)} value={password} />
                                </div>
                                <Button type='submit' className='btn submit' disabled={isLoading}>Login</Button>
                                { error && <div className="alert alert-danger py-2 mt-3">{error}</div>}
                            </Form>
                        </Card.Body>
                    </Card>
                    <Link to='/register' className="px-3">Create your new account</Link>
                </Col>
            </Container>  
      </section>
    </main>
    );
}
 
export default Login;