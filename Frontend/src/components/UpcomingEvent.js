import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const UpcomingEvent = () => {
    return (
        <Card>
            <Card.Body className="upcoming-event">
                <Card.Title as="div">
                    <div className="text-center">Upcoming events:</div>
                </Card.Title>
                <img src="../../../Api/public/img/forest.jpg" alt="Title" className="img-fluid event-img" />
                <Card.Text as="p">
                    <h5>Holiday</h5>
                    Friday 15:00
                </Card.Text>
                <div className="d-grid gap-2">
                    <Link to='#' className="btn info-event" role="button">Info</Link>
                </div>
            </Card.Body>
        </Card>
    );
}
 
export default UpcomingEvent;