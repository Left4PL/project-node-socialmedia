import { Col, Card, Container } from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css";

// components
// import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const CreatePost = () => {

    return (
        <main className="pt-5">
            <section>
                <Container fluid='xl'>
                    <Col md={7}>
                        <Card>
                            <Card.Body>
                                <Card.Title as='h4'>404 - Page Not Found</Card.Title>
                                <Link to='/'>Return to Main Page</Link>
                            </Card.Body>
                        </Card>
                    </Col>
                </Container>  
            </section>
        </main>
    )
}

export default CreatePost