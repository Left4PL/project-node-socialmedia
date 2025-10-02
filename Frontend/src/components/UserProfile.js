import { Card, ListGroup } from "react-bootstrap";

const UserProfile = () => {
    return (
        <Card className="user-profile">
            <Card.Body>
                <Card.Title>
                    My Profile
                </Card.Title>
                <img src="" alt="img" />
                    <hr></hr>
                <ListGroup>
                    <div className="user-info employment">
                        lul
                    </div>
                    <div className="user-info localization">
                        lol
                    </div>
                    <div className="user-info birthday">
                        lel
                    </div>
                </ListGroup>
            </Card.Body>
        </Card>
    );
}
 
export default UserProfile;