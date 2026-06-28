import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Form, Button, Alert, Card} from "react-bootstrap";
import API_URL from "../config";

function Register(props) {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [phone, setPhone] = useState("")
    const [password, setPassword] = useState("")
    const [password2, setPassword2] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    useEffect(() => {
        if (localStorage.getItem("token")) {
            window.location.href = "/doctors"
        }
    }, [])

    function register() {
        setError("")
        setSuccess("")
        if (password !== password2) {
            setError("Passwords do not match")
            return
        }
        let data = JSON.stringify({
            "username": username,
            "email": email,
            "first_name": firstName,
            "last_name": lastName,
            "phone": phone,
            "password": password,
            "password2": password2
        })
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: API_URL + '/auth/register/',
            headers: {'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                setSuccess("Account created! Please login.")
                setTimeout(() => {
                    window.location.href = "/login"
                }, 1500)
            })
            .catch((error) => {
                if (error.response && error.response.data) {
                    let msg = JSON.stringify(error.response.data)
                    setError(msg)
                } else {
                    setError("Registration failed. Please try again.")
                }
            })
    }

    return (
        <Container className="mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <Card>
                        <Card.Header>
                            <h4>Register</h4>
                        </Card.Header>
                        <Card.Body>
                            {error && <Alert variant="danger">{error}</Alert>}
                            {success && <Alert variant="success">{success}</Alert>}
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setUsername(e.target.value)} placeholder="Choose a username"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Enter email"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setFirstName(e.target.value)} placeholder="Enter first name"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setLastName(e.target.value)} placeholder="Enter last name"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone</Form.Label>
                                    <Form.Control type="text" onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Enter password"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control type="password" onChange={(e) => setPassword2(e.target.value)} placeholder="Confirm password"/>
                                </Form.Group>
                                <Button variant="primary" onClick={register}>Register</Button>
                                <span className="ms-3">Already have an account? <a href="/login">Login here</a></span>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </Container>
    )
}

export default Register;
