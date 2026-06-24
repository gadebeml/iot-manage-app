// App.jsx
import React, { useState,useEffect } from 'react';
import io from 'socket.io-client';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ViewMap } from './component/mapPage';
import RenderOnRole from './security/RenderOnRole'
import SecurityService from './security/SecurityService';

const socket = io.connect('http://massive.meraka.csir.co.za:4055',  { transports: ['websocket'] }); // Connect to your backend

function App() {
const [gps, setGps] = useState(null);
const [isEmail, isManagerEmail] = useState(null);
const [department, setDepartment] = useState(null);
  useEffect(() => {
    socket.on('fiware-update', (data) => {
      // Display a notification using react-toastify
    
      if (data && data.department )
      {        
         setGps(data.gps);
         isManagerEmail(data.managerEmail === SecurityService.getEmail()); //determines whether there 
         setDepartment(data.department)
       
        toast.info(`Employee, ${data.name} who works in  ${data.department} department, used the allocated smartphone for ${data.activity} to call ${data.phone} or visit ${data.web} website during office hours !`, {
            position: "top-right",
            autoClose: 1000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            delay: 3000,
        });
      }
    });

    return () => {
      socket.off('fiware-update');
    };
  }, []);
if (gps)
  return (
    <div className="App">
        <RenderOnRole roles={['offline_access']} showNotAllowed>
          <center>
          <h1>Manager Application </h1>
          
            <b>Manager {SecurityService.getUsername()}  
               <p><button type="button" onClick={() => {SecurityService.doLogout()}}  label='Logout' severity="success" >Logout </button></p>
             </b>
               <ToastContainer />                                  
            
             <ViewMap longitude={gps.split(",")[0]} latitude={gps.split(",")[1]}/>        
           
         
         </center>
       </RenderOnRole>
    </div>

     
      
  );
}

export default App;