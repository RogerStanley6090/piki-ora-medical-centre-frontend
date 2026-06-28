import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert, Badge} from "react-bootstrap";
import API_URL from "../config";

function ManageAppointments(props) {
    const [token, setToken] = useState("")
    const [appointments, setAppointments] = useState([])
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            window.location.href = "/login"
        }
        if (localStorage.getItem("is_admin") !== "true") {
            window.location.href = "/doctors"
        }
        setToken(localStorage.getItem("token"))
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

    function deleteAppointment(id) {
        if (!window.confirm("Delete this appointment?")) return
        let config = {
            method: 'delete',
            url: API_URL + '/appointments/' + id + '/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Appointment deleted.")
                getAppointments()
            })
            .catch((error) => {
                setError("Failed to delete appointment")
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
            <h2>Manage Appointments</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.length === 0 && (
                        <tr>
                            <td colSpan="7" className="text-center">No appointments found.</td>
                        </tr>
                    )}
                    {appointments.map((appt) => (
                        <tr key={appt.id}>
                            <td>{appt.patient_username}</td>
                            <td>{appt.slot_detail && appt.slot_detail.doctor_name}</td>
                            <td>{appt.slot_detail && appt.slot_detail.date}</td>
                            <td>{appt.slot_detail && appt.slot_detail.start_time}</td>
                            <td>{appt.reason}</td>
                            <td>{getStatusBadge(appt.status)}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => deleteAppointment(appt.id)}>Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    )
}

export default ManageAppointments;
