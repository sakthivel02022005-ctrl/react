import React from "react";
import {Link, Outlet} from "react-router-dom"

function Dashboard() {
    

    return (
        <div>
            <h1>dashboard</h1>
            <nav>
                <Link to= "home">home</Link> | {" "}
                <Link to= "userprofile">userprofile</Link>
            </nav>
            <Outlet/>
        </div>
       
    );
}

export default Dashboard;