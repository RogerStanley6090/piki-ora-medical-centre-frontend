import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert, Badge} from "react-bootstrap";
import API_URL from "../config";

function MyAppointments(props) {
    const [token, setToken] = useState("")
    const [appointments, setAppointments] = useState([])
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    useEffect(() => {
        if (localStorage.getItem("token")) {
            setToken(localStorage.getItem("token"))
        } else {
            window.location.href = "/login"
        }
    }, [])

    useEffect(() => {
        if (token) {
            getAppointments()
        }
    }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

    function getAppointments() {
        let config = {
            method: 'get',
            url: API_URL + '/appointments/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setAppointments(response.data)
            })
            .catch((error) => {
                setError("Failed to load appointments")
            })
    }

    function cancelAppointment(id) {
        let data = JSON.stringify({"status": "CANCELLED"})
        let config = {
            method: 'patch',
            url: API_URL + '/appointments/' + id + '/',
            headers: {'Authorization': 'Token ' + token, 'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Appointment cancelled.")
                getAppointments()
            })
            .catch((error) => {
                setError("Failed to cancel appointment")
            })
    }

    function getStatusBadge(status) {
        if (status === 'BOOKED') return <Badge bg="primary">Booked</Badge>
        if (status === 'CANCELLED') return <Badge bg="danger">Cancelled</Badge>
        if (status === 'COMPLETED') return <Badge bg="success">Completed</Badge>
        return <Badge bg="secondary">{status}</Badge>
    }

    return (
        <Container className="mt-4">
            <h2>My Appointments</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.length === 0 && (
                        <tr>
                            <td colSpan="6" className="text-center">No appointments found.</td>
                        </tr>
                    )}
                    {appointments.map((appt) => (
                        <tr key={appt.id}>
                            <td>{appt.slot_detail && appt.slot_detail.doctor_name}</td>
                            <td>{appt.slot_detail && appt.slot_detail.date}</td>
                            <td>{appt.slot_detail && appt.slot_detail.start_time} - {appt.slot_detail && appt.slot_detail.end_time}</td>
                            <td>{appt.reason}</td>
                            <td>{getStatusBadge(appt.status)}</td>
                            <td>
                                {appt.status === 'BOOKED' && (
                                    <Button variant="danger" size="sm" onClick={() => cancelAppointment(appt.id)}>
                                        Cancel
                                    </Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    )
}

export default MyAppointments;
