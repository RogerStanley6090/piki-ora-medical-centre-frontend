import React, {Fragment, useState, useEffect} from 'react';
import {Nav, Navbar, Container} from "react-bootstrap";

function Navigation(props) {
    const [isLogin, setIsLogin] = useState(false)
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        if (localStorage.getItem("token")) {
            setIsLogin(true)
        }
        if (localStorage.getItem("is_admin") === "true") {
            setIsAdmin(true)
        }
    }, [])

    function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("username")
        localStorage.removeItem("is_admin")
        window.location.href = "/login"
    }

    return (
        <Fragment>
            <Navbar bg="primary" variant="dark" expand="lg">
                <Container>
                    <Navbar.Brand href="/">Piki Ora Medical Centre</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            {isLogin && <Nav.Link href="/doctors">Doctors</Nav.Link>}
                            {isLogin && !isAdmin && <Nav.Link href="/my-appointments">My Appointments</Nav.Link>}
                            {isLogin && isAdmin && <Nav.Link href="/admin">Admin Dashboard</Nav.Link>}
                            {isLogin && isAdmin && <Nav.Link href="/admin/doctors">Manage Doctors</Nav.Link>}
                            {isLogin && isAdmin && <Nav.Link href="/admin/slots">Manage Slots</Nav.Link>}
                            {isLogin && isAdmin && <Nav.Link href="/admin/appointments">Manage Appointments</Nav.Link>}
                            {isLogin && isAdmin && <Nav.Link href="/admin/patients">Manage Patients</Nav.Link>}
                        </Nav>
                        <Nav>
                            {!isLogin && <Nav.Link href="/login">Login</Nav.Link>}
                            {!isLogin && <Nav.Link href="/register">Register</Nav.Link>}
                            {isLogin && <Nav.Link onClick={logout}>Logout</Nav.Link>}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </Fragment>
    );
}

export default Navigation;
