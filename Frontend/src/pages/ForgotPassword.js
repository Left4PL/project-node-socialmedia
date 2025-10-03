import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForgotPwd } from "../hooks/useForgotPwd";

const ForgotPwd = () => {
    const [ email, setEmail ] = useState('')
    const { sendpwdrequest, error, isLoading } = useForgotPwd()
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        await sendpwdrequest(email)
        navigate('/login')
    }

    return (
    <main className="pt-5">
    <section>
        <Container fluid='xl'>
            <Col md={7}>
                <Card>
                    <Card.Body>
                        <Card.Title as='h4'>Reset your password</Card.Title>
                        <hr />
                        <Form method="POST" onSubmit={ handleSubmit }>
                            <div className="mb-3">
                                <FormLabel>Email</FormLabel>
                                <input type="email" className='form-control' name="" id="" aria-describedby="emailHelpId" placeholder="example: abc@email.com" onChange={(e) => setEmail(e.target.value)} value={ email }/>
                                <small id='helpId' className='form-text text-muted'>if you forgot your password, send request on your e-mail to reset your password</small>
                            </div>
                            <Button type='submit' className='btn submit' disabled={ isLoading }>Send request</Button>
                            { error && <div className="alert alert-danger py-2 mt-3">{error}</div>}
                        </Form>
                    </Card.Body>
                </Card>
                <Link to='/login' className="px-3">Return to login</Link>
            </Col>
        </Container>  
  </section>
</main>);
}
 
export default ForgotPwd;