import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";

const Login = () => {
    return (
    <main>
        <section>
            <Container fluid='xl'>
                <Col md={7}>
                    <Card>
                        <Card.Body>
                            <Card.Title as='h4'>Login</Card.Title>
                            <hr />
                            <Form method="POST">
                                <div className="mb-3">
                                    <FormLabel>Email</FormLabel>
                                    <input type="email" class='form-control' name="" id="" aria-describedby="emailHelpId" placeholder="example: abc@email.com" />
                                </div>
                                <div className="mb-3">
                                    <FormLabel>Password</FormLabel>
                                    <input type="password" class='form-control' name="" id="" />
                                </div>
                                <Button type='submit' class='btn submit'>Login</Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Container>  
      </section>
    </main>
    );
}
 
export default Login;