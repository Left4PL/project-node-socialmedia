import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useResetPwd } from "../hooks/useResetPwd";

const ForgotPwd = () => {
    const [ password, setPassword ] = useState('')
    const { resetpwd, error, isLoading } = useResetPwd()
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        await resetpwd(password)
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
                            <FormLabel>Set new Password on your account</FormLabel>
                                <input type='password' className='form-control' aria-describedby="helpId" onChange={(e) => setPassword(e.target.value)} value={password} />
                                <small id='helpId' className='form-text text-muted'>Your password need to include letters, digits with lowercase and uppercase</small>
                        </div>
                            <Button type='submit' className='btn submit' disabled={ isLoading }>Send request</Button>
                            { error && <div className="alert alert-danger py-2 mt-3">{error}</div>}
                        </Form>
                    </Card.Body>
                </Card>
                <Link to='/login' className="px-3">Reset your password</Link>
            </Col>
        </Container>  
  </section>
</main>);
}
 
export default ForgotPwd;