import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Table, Button, Alert} from "react-bootstrap";
import API_URL from "../config";

function ManagePatients(props) {
    const [token, setToken] = useState("")
    const [patients, setPatients] = useState([])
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
            getPatients()
        }
    }, [token]) // eslint-disable-line react-hooks/exhaustive-deps

    function getPatients() {
        let config = {
            method: 'get',
            url: API_URL + '/patients/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setPatients(response.data)
            })
            .catch((error) => {
                setError("Failed to load patients")
            })
    }

    function deletePatient(id) {
        if (!window.confirm("Delete this patient account?")) return
        let config = {
            method: 'delete',
            url: API_URL + '/patients/' + id + '/',
            headers: {'Authorization': 'Token ' + token}
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Patient deleted.")
                getPatients()
            })
            .catch((error) => {
                setError("Failed to delete patient")
            })
    }

    return (
        <Container className="mt-4">
            <h2>Manage Patients</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.length === 0 && (
                        <tr>
                            <td colSpan="6" className="text-center">No patients found.</td>
                        </tr>
                    )}
                    {patients.map((patient) => (
                        <tr key={patient.id}>
                            <td>{patient.username}</td>
                            <td>{patient.first_name}</td>
                            <td>{patient.last_name}</td>
                            <td>{patient.email}</td>
                            <td>{patient.phone}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => deletePatient(patient.id)}>Delete</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    )
}

export default ManagePatients;
