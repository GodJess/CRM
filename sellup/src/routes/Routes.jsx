import App from "../App.jsx"
import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const Routing = ()=>{
    return(
        <Router>
            <Routes>
                <Route path ='/' element = {<App />} />
            </Routes>
        </Router>
    )
}

export default Routing