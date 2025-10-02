import { Container } from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css";

// components
import UserProfile from "../components/UserProfile";
import MyList from "../components/MyList";
import Interests from "../components/Interests";

const Home = () => {
    return (
        <main>
        <Container fluid="xl">
            <aside className="col-md-3">
                <UserProfile />
                <MyList />
                <Interests />
            </aside>
            <section className="container">
                main
            </section>
            <aside className="col-md-2">
                right column
            </aside>
        </Container>
        </main>

    )
}

export default Home