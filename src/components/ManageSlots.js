import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert, Modal, Form} from "react-bootstrap";
import API_URL from "../config";

function ManageSlots(props) {
    const [token, setToken] = useState("")
    const [slots, setSlots] = useState([])
    const [doctors, setDoctors] = useState([])
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [showModal, setShowModal] = useState(false)
    const [doctorId, setDoctorId] = useState("")
    const [date, setDate] = useState("")
    const [startTime, setStartTime] = useState("")
    const [endTime, setEndTime] = useState("")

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
            getSlots()
            getDoctors()
        }
    }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

    function getSlots() {
        let config = {
            method: 'get',
            url: API_URL + '/slots/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSlots(response.data)
            })
            .catch((error) => {
                setError("Failed to load slots")
            })
    }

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
                console.log("Failed to load doctors")
            })
    }

    function openAdd() {
        setDoctorId("")
        setDate("")
        setStartTime("")
        setEndTime("")
        setError("")
        setShowModal(true)
    }

    function addSlot() {
        let data = JSON.stringify({
            "doctor": doctorId,
            "date": date,
            "start_time": startTime,
            "end_time": endTime,
            "is_available": true
        })
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: API_URL + '/slots/',
            headers: {'Authorization': 'Token ' + token, 'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Slot added.")
                setShowModal(false)
                getSlots()
            })
            .catch((error) => {
                if (error.response && error.response.data) {
                    setError(JSON.stringify(error.response.data))
                } else {
                    setError("Failed to add slot")
                }
            })
    }

    function deleteSlot(id) {
        if (!window.confirm("Delete this slot?")) return
        let config = {
            method: 'delete',
            url: API_URL + '/slots/' + id + '/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Slot deleted.")
                getSlots()
            })
            .catch((error) => {
                setError("Failed to delete slot")
            })
    }

    return (
        <Container className="mt-4">
            <h2>Manage Appointment Slots</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Button variant="success" className="mb-3" onClick={openAdd}>Add Slot</Button>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Available</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {slots.map((slot) => (
                        <tr key={slot.id}>
                            <td>{slot.doctor_name}</td>
                            <td>{slot.date}</td>
                            <td>{slot.start_time}</td>
                            <td>{slot.end_time}</td>
                            <td>{slot.is_available ? "Yes" : "No"}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => deleteSlot(slot.id)}>Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Add Appointment Slot</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Doctor</Form.Label>
                            <Form.Select onChange={(e) => setDoctorId(e.target.value)} value={doctorId}>
                                <option value="">-- Select Doctor --</option>
                                {doctors.map((d) => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Date</Form.Label>
                            <Form.Control type="date" value={date} onChange={(e) => setDate(e.target.value)}/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Start Time</Form.Label>
                            <Form.Control type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)}/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>End Time</Form.Label>
                            <Form.Control type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)}/>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={addSlot}>Add Slot</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}

export default ManageSlots;
