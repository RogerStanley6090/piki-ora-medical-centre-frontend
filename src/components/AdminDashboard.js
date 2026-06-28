import React, {useState, useEffect} from 'react';
import {Container, Row, Col, Card, Button} from "react-bootstrap";

function AdminDashboard(props) {
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            window.location.href = "/login"
        }
        if (localStorage.getItem("is_admin") !== "true") {
            window.location.href = "/doctors"
        } else {
            setIsAdmin(true)
        }
    }, [])

    if (!isAdmin) {
        return null
    }

    return (
        <Container className="mt-4">
            <h2>Admin Dashboard</h2>
            <p>Welcome, Admin. Manage the clinic from here.</p>
            <Row className="mt-3">
                <Col md={3} className="mb-3">
                    <Card>
                        <Card.Body>
                            <Card.Title>Doctors</Card.Title>
                            <Card.Text>Add, edit, or remove doctors.</Card.Text>
                            <Button variant="primary" href="/admin/doctors">Manage Doctors</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3} className="mb-3">
                    <Card>
                        <Card.Body>
                            <Card.Title>Appointment Slots</Card.Title>
                            <Card.Text>Create or delete time slots.</Card.Text>
                            <Button variant="primary" href="/admin/slots">Manage Slots</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3} className="mb-3">
                    <Card>
                        <Card.Body>
                            <Card.Title>Appointments</Card.Title>
                            <Card.Text>View and manage all appointments.</Card.Text>
                            <Button variant="primary" href="/admin/appointments">Manage Appointments</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3} className="mb-3">
                    <Card>
                        <Card.Body>
                            <Card.Title>Patients</Card.Title>
                            <Card.Text>View and manage patient accounts.</Card.Text>
                            <Button variant="primary" href="/admin/patients">Manage Patients</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default AdminDashboard;
