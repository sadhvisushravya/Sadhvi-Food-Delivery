import React from 'react';
import {Form,FormGroup,Label,Input} from  'reactstrap';
import {FacebookLoginButton,GoogleLoginButton} from 'react-social-login-buttons';
import './signup.css';
import axios from 'axios';
import Swal from 'sweetalert2';

const API_URL = (process.env.REACT_APP_API_URL || 'http://localhost:3002').replace(/\/$/, '');

class Signup extends React.Component{
    constructor(props){
        super(props);
        this.state={
            name:"",
            email:"",
            password:"",
            nameerror:false,
            emailerror:false,
            passworderror:false,
            submitting:false
        }
        this.validateForm=this.validateForm.bind(this);
        this.onChangeInput=this.onChangeInput.bind(this);

    }
    validateForm(event){
            event.preventDefault();
            const name= this.state.name.trim();
            const email= this.state.email.trim();
            const password= this.state.password;

            const nameerror = !name;
            const emailerror = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            const passworderror = password.length < 8;
            this.setState({nameerror, emailerror, passworderror});

            if(nameerror || emailerror || passworderror){
                Swal.fire(
                    'Check your details',
                    'Enter your name, a valid email and a password of at least 8 characters.',
                    'warning'
                );
                return;
            }

            this.setState({submitting:true});
            axios.post(`${API_URL}/signup`, {name, email, password})
              .then(() => {
                this.setState({name:"", email:"", password:""});
                Swal.fire('Congrats!', 'Your account has been created.', 'success');
              })
              .catch((error) => {
                const message = (error.response && error.response.data && error.response.data.message)
                    || 'Could not reach the server. It may be waking up, please try again in a minute.';
                Swal.fire('Signup failed', message, 'error');
              })
              .finally(() => {
                this.setState({submitting:false});
              });
    }
    onChangeInput(event){
        const name=event.target.name;
        const value=event.target.value;
        this.setState({[name]:value})
    }
    render(){
        return(
            <Form className="signup" onSubmit={this.validateForm}>
                <h2 className="text-center"><span>Sign Up Form</span> </h2>
                <h3 className="text-center">Welcome</h3>
                <FormGroup>
                    <Label className="mt-0 mb-0">Name</Label>
                    <Input className="mt-0 mb-0" type="text" style={{border:(this.state.nameerror)?"1px solid red":""}} value={this.state.name} name="name" placeholder="Name" onChange={(e)=>this.onChangeInput(e)}/>
                </FormGroup>
                <FormGroup>
                    <Label className="mt-0 mb-0">Email</Label>
                    <Input className="mt-0 mb-0" type="email" style={{border:(this.state.emailerror)?"1px solid red":""}} value={this.state.email} name="email" placeholder="Email" onChange={(e)=>this.onChangeInput(e)}/>
                </FormGroup>
                <FormGroup>
                    <Label className="mt-0 mb-0">Password</Label>
                    <Input className="mt-0 mb-0" type="password" style={{border:(this.state.passworderror)?"1px solid red":""}} value={this.state.password} name="password" placeholder="Password (min 8 characters)"  onChange={(e)=>this.onChangeInput(e)}/>
                </FormGroup>
                <Input type="submit" className="btn-lg btn-dark btn-block mt-0 mb-0" value={this.state.submitting ? "Signing up..." : "Sign Up"} disabled={this.state.submitting}/>
                <div className="text-center pt-3 mt-1 mb-1">
                Or continue with your social account
                </div>
                <FacebookLoginButton className="mt-0 mb-0"/>
                <GoogleLoginButton className="mt-1 mb-0"/>

                <div className="text-center pt-3">
                Already have an account?</div>
                <div className="text-center">
                <a href="/">Log In</a>
                <span className="p-2">|</span>
                <a href="/">Forgot Password</a>
                </div>
            </Form>
        );
    }
}

export default Signup;
