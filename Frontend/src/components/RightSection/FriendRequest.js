import { Card } from "react-bootstrap";

const FriendRequest = () => {
    return (
        <Card className="friend-request">
            <Card.Body>
                <Card.Title>
                    <div className="text-center">Friend Request</div>
                </Card.Title>
                <img src="#" alt="Title" />
                <Card.Text as='div'>
                    <div className="text-center">Jane Doe</div>
                </Card.Text>
                <div className="d-grid gap-2 d-md-block text-center">
                    <button type="button" className="btn accept">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-check" viewBox="0 0 16 16">
                            <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z"/>
                        </svg>
                    </button>
                    <button type="button" className="btn reject">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-x" viewBox="0 0 16 16">
                            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </button>
                </div>
            </Card.Body>
        </Card>
    );
}
 
export default FriendRequest;