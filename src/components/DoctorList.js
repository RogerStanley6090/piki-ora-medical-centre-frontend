import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert, Modal, Form} from "react-bootstrap";
import API_URL from "../config";

function DoctorList(props) {
    const [token, setToken] = useState("")
    const [doctors, setDoctors] = useState([])
    const [slots, setSlots] = useState([])
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [showModal, setShowModal] = useState(false)
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const [selectedSlot, setSelectedSlot] = useState("")
    const [reason, setReason] = useState("")

    useEffect(() => {
        if (localStorage.getItem("token")) {
            setToken(localStorage.getItem("token"))
        } else {
            window.location.href = "/login"
        }
    }, [])

    useEffect(() => {
        if (token) {
            getDoctors()
        }
    }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

    function getDoctors() {
        let config = {
            method: 'get',
            url: API_URL + '/doctors/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setDoctors(response.data)
            })
            .catch((error) => {
                setError("Failed to load doctors")
            })
    }

    function getSlots(doctorId) {
        let config = {
            method: 'get',
            url: API_URL + '/slots/?doctor=' + doctorId + '&available=true',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSlots(response.data)
            })
            .catch((error) => {
                setSlots([])
            })
    }

    function openBooking(doctor) {
        setSelectedDoctor(doctor)
        setSelectedSlot("")
        setReason("")
        setError("")
        setSuccess("")
        getSlots(doctor.id)
        setShowModal(true)
    }

    function bookAppointment() {
        if (!selectedSlot) {
            setError("Please select a time slot")
            return
        }
        let data = JSON.stringify({"slot": selectedSlot, "reason": reason})
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: API_URL + '/appointments/',
            headers: {'Authorization': 'Token ' + token, 'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Appointment booked successfully!")
                setShowModal(false)
            })
            .catch((error) => {
                if (error.response && error.response.data) {
                    setError(JSON.stringify(error.response.data))
                } else {
                    setError("Failed to book appointment")
                }
            })
    }

    return (
        <Container className="mt-4">
            <h2>Our Doctors</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map((doctor) => (
                        <tr key={doctor.id}>
                            <td>{doctor.name}</td>
                            <td>{doctor.specialization}</td>
                            <td>{doctor.email}</td>
                            <td>{doctor.phone}</td>
                            <td>
                                <Button variant="primary" size="sm" onClick={() => openBooking(doctor)}>
                                    Book Appointment
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Book Appointment - {selectedDoctor && selectedDoctor.name}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Select Time Slot</Form.Label>
                            <Form.Select onChange={(e) => setSelectedSlot(e.target.value)} value={selectedSlot}>
                                <option value="">-- Select a slot --</option>
                                {slots.map((slot) => (
                                    <option key={slot.id} value={slot.id}>
                                        {slot.date} {slot.start_time} - {slot.end_time}
                                    </option>
                                ))}
                            </Form.Select>
                            {slots.length === 0 && <p className="text-muted mt-1">No available slots for this doctor.</p>}
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Reason for Visit</Form.Label>
                            <Form.Control as="textarea" rows={3} onChange={(e) => setReason(e.target.value)} placeholder="Enter reason for visit"/>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={bookAppointment}>Book</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}

export default DoctorList;
