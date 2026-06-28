import React, {useState, useEffect} from 'react';
import axios from "axios";
import {Container, Form, Button, Alert, Card} from "react-bootstrap";
import API_URL from "../config";

function Login(props) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [isLogin, setIsLogin] = useState(false)

    useEffect(() => {
        if (localStorage.getItem("token")) {
            setIsLogin(true)
        }
    }, [])

    function usernameHandler(e) {
        setUsername(e.target.value)
    }

    function passwordHandler(e) {
        setPassword(e.target.value)
    }

    function login() {
        setError("")
        let data = JSON.stringify({"username": username, "password": password})
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: API_URL + '/auth/login/',
            headers: {'Content-Type': 'application/json'},
            data: data
        }
        axios.request(config)
            .then((response) => {
                localStorage.setItem("token", response.data.token)
                localStorage.setItem("username", response.data.user.username)
                localStorage.setItem("is_admin", response.data.user.is_admin_staff)
                if (response.data.user.is_admin_staff) {
                    window.location.href = "/admin"
                } else {
                    window.location.href = "/doctors"
                }
            })
            .catch((error) => {
                setError("Wrong username or password")
            })
    }

    if (isLogin) {
        window.location.href = "/doctors"
        return null
    }

    return (
        <Container className="mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <Card>
                        <Card.Header>
                            <h4>Login</h4>
                        </Card.Header>
                        <Card.Body>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Username</Form.Label>
                                    <Form.Control type="text" onChange={usernameHandler} placeholder="Enter username"/>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" onChange={passwordHandler} placeholder="Enter password"/>
                                </Form.Group>
                                <Button variant="primary" onClick={login}>Login</Button>
                                <span className="ms-3">No account? <a href="/register">Register here</a></span>
                            </Form>
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </Container>
    )
}

export default Login;
