import { Col, Container} from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css";

// components
import UserProfile from "../components/LeftSection/UserProfile";
import MyList from "../components/LeftSection/MyList";
import Interests from "../components/LeftSection/Interests";
import AlertMessage from "../components/LeftSection/AlertMessage";
import Status from '../components/Posts/Status';
// import { useEffect, useState } from "react";
import UpcomingEvent from "../components/RightSection/UpcomingEvent";
import FriendRequest from "../components/RightSection/FriendRequest";
import Ads from "../components/RightSection/Ads";
import Bug from "../components/RightSection/Bug";
import NavBar from '../components/Navbar'
import Footer from '../components/Footer'
import Posts from "../components/Posts/Posts";
const Home = () => {

    return (
        <main>
            <header>
                <NavBar />
            </header>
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
                    <Posts />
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