import { Card, ListGroup } from "react-bootstrap";

const UserProfile = () => {

    return (
        <Card className="user-profile">
            <Card.Body>
                <Card.Title>
                    Example
                    {/* {userInfo.first_name}&nbsp;{userInfo.last_name} */}
                </Card.Title>
                <img src="{userInfo.avatar}" alt="img" />
                    <hr></hr>
                <ListGroup>
                    <div className="user-info employment">
                    Example
                        {/* {userInfo.employment} */}
                    </div>
                    <div className="user-info localization">
                    Example
                        {/* {userInfo.residence} */}
                    </div>
                    <div className="user-info birthday">
                    Example
                        {/* {userInfo.birthday} */}
                    </div>
                </ListGroup>
            </Card.Body>
        </Card>
    );
}
 
export default UserProfile;