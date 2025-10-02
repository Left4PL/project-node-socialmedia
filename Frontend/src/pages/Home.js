import { Col, Container} from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css";

// components
import UserProfile from "../components/UserProfile";
import MyList from "../components/MyList";
import Interests from "../components/Interests";
import AlertMessage from "../components/AlertMessage";
import Status from '../components/Status';
import { useEffect, useState } from "react";
import UpcomingEvent from "../components/UpcomingEvent";
import FriendRequest from "../components/FriendRequest";
import Ads from "../components/Ads";
import Bug from "../components/Bug";
import Footer from '../components/Footer'
const Home = () => {
    const [ userInfo, setUserInfo ] = useState(null)

    useEffect(() => {
        const fetchUserInfo = async () => {
            const response = await fetch('http://localhost:4000/api/home')
            const json = await response.json()

            if(response.ok)
            {
                setUserInfo(json)
            }
        }

        fetchUserInfo()
    },[])
    return (
        <main>
            <Container fluid="xl">
                <Col md={3}>
                    <Container>
                        <aside>
                            <UserProfile />
                            <MyList />
                            <Interests />
                            <AlertMessage />
                        </aside>
                    </Container>
                </Col>
                <section className="container">
                    <Status />
                </section>
                <Col md={2}>
                    <Container>
                        <aside>
                            <UpcomingEvent />
                            <FriendRequest />
                            <Ads />
                            <Bug />
                        </aside>
                    </Container>
                </Col>
            </Container>    
            
            <footer>
                <Footer />
            </footer>
        </main>
    )
}

export default Home