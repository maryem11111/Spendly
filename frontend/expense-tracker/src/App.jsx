import React from 'react'
import {BrowserRouter as Router, Routes, Route, Navigate,} from "react-router-dom"
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import Homee from './pages/Dashboard/Homee';
import Income from './pages/Dashboard/Income';
import Expense from './pages/Dashboard/Expense';
import UserProvider from './context/userContext';
import {Toaster} from 'react-hot-toast'
const App = () => {
  return (
    <UserProvider>
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />
          <Route path="login" exact element = {<Login />}/>
          <Route path="signUp" exact element = {<SignUp />}/>
          <Route path="Dashboard" exact element = {<Homee />}/>
          <Route path="Income" exact element = {<Income />}/>
          <Route path="Expense" exact element = {<Expense />}/>
        </Routes>
      </Router>
    </div>

    <Toaster
       toastOptions={{
        className: "",
        style: {
          fontSize:'13px'
        },
       }}
    />
    </UserProvider>
  )
}

export default App;

const Root = () =>{
  //Check if token exists in localStorage
  const isAuthenticated = !!localStorage.getItem("token");

  //Redirect to dashboard if authentificated, otherwise to login
  return isAuthenticated ?(
    <Navigate to="/dashboard" />
): (
    <Navigate to="/login"/>
);
};
