import { Button, Card, Col, Container, Form, FormLabel } from "react-bootstrap";

const Register = () => {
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
                                <Form method="post">
                                    <div className="mb-3">
                                        <FormLabel>First Name*</FormLabel>
                                        <input type='text' class='form-control' aria-describedby="helpId" placeholder='example: John' />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Last Name*</FormLabel>
                                        <input type='text' class='form-control' aria-describedby="helpId" placeholder='example: John' />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Your email*</FormLabel>
                                        <input type='text' class='form-control' aria-describedby="helpId" placeholder='example: abc@email.com' />
                                        <small id='helpId' class='form-text text-muted'>Make sure email you've chosen isn't already used</small>
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>What's your Employment status? (where are you working):</FormLabel>
                                        <input type='text' class='form-control' aria-describedby="helpId" placeholder='example: Designer, UI' />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Your Birthday*</FormLabel>
                                        <input type='text' class='form-control' aria-describedby="helpId" placeholder='example: April 1,1998' />
                                    </div>
                                    <div className="mb-3">
                                        <FormLabel>Add your avatar</FormLabel>
                                        <input type='file' class='form-control' aria-describedby="helpId" />
                                        <small id='helpId' class='form-text text-muted'>Maximum resolution file 500x500 px</small>
                                    </div>

                                    <div class="mb-3">
                                        <small id="helpId" class="form-text text-muted">* field required</small>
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
 
export default Register;