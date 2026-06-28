import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert, Modal, Form} from "react-bootstrap";
import API_URL from "../config";

function ManageDoctors(props) {
    const [token, setToken] = useState("")
    const [doctors, setDoctors] = useState([])
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [showModal, setShowModal] = useState(false)
    const [editDoctor, setEditDoctor] = useState(null)
    const [name, setName] = useState("")
    const [specialization, setSpecialization] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [bio, setBio] = useState("")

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

    function openAdd() {
        setEditDoctor(null)
        setName("")
        setSpecialization("")
        setEmail("")
        setPhone("")
        setBio("")
        setError("")
        setShowModal(true)
    }

    function openEdit(doctor) {
        setEditDoctor(doctor)
        setName(doctor.name)
        setSpecialization(doctor.specialization)
        setEmail(doctor.email)
        setPhone(doctor.phone)
        setBio(doctor.bio || "")
        setError("")
        setShowModal(true)
    }

    function saveDoctor() {
        let data = JSON.stringify({
            "name": name,
            "specialization": specialization,
            "email": email,
            "phone": phone,
            "bio": bio
        })
        let config = {
            method: editDoctor ? 'put' : 'post',
            maxBodyLength: Infinity,
            url: editDoctor ? API_URL + '/doctors/' + editDoctor.id + '/' : API_URL + '/doctors/',
            headers: {'Authorization': 'Token ' + token, 'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                setSuccess(editDoctor ? "Doctor updated." : "Doctor added.")
                setShowModal(false)
                getDoctors()
            })
            .catch((error) => {
                if (error.response && error.response.data) {
                    setError(JSON.stringify(error.response.data))
                } else {
                    setError("Failed to save doctor")
                }
            })
    }

    function deleteDoctor(id) {
        if (!window.confirm("Delete this doctor?")) return
        let config = {
            method: 'delete',
            url: API_URL + '/doctors/' + id + '/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Doctor deleted.")
                getDoctors()
            })
            .catch((error) => {
                setError("Failed to delete doctor")
            })
    }

    return (
        <Container className="mt-4">
            <h2>Manage Doctors</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Button variant="success" className="mb-3" onClick={openAdd}>Add Doctor</Button>
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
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
                                <Button variant="warning" size="sm" className="me-2" onClick={() => openEdit(doctor)}>Edit</Button>
                                <Button variant="danger" size="sm" onClick={() => deleteDoctor(doctor.id)}>Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>{editDoctor ? "Edit Doctor" : "Add Doctor"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Dr. Full Name"/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Specialization</Form.Label>
                            <Form.Control type="text" value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="e.g. General Practice"/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="doctor@clinic.nz"/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Phone</Form.Label>
                            <Form.Control type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09XXXXXXX"/>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Bio</Form.Label>
                            <Form.Control as="textarea" rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Short bio..."/>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
                    <Button variant="primary" onClick={saveDoctor}>Save</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}

export default ManageDoctors;
