import React from 'react'
import { useState , useEffect } from 'react';
import { Link ,  useNavigate } from 'react-router-dom';
import axios from 'axios';

const ViewExpoDetails = () => {
  const[expoDetails , setExpoDetails] = useState([])
  // Function to handle edit button click
 
// Fetch expo details from the server
  const fetchExpoDetails = async () => {
    try{
      const response = await axios.get("http://localhost:2000/getExpoDetails");
      console.log(response.data);
      setExpoDetails(response.data.expoDetails);
    }catch(error){
      console.error("Error fetching expo details:", error);
    }
  }
   
   
  useEffect(() => {
    fetchExpoDetails();
  }, []);

const handleDelete = async(id) => {
  try {
     const response = await axios.delete(`http://localhost:2000/deleteExpo/${id}`);
     console.log(response);
    fetchExpoDetails(); 
  } catch (error) {
    console.error("Error deleting expo details:", error);
  }
};

return (
    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
      <table className="table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Date</th>
            <th>Description</th>
             <th>Location</th>
            <th>Theme</th>
            <th>Action</th>

          </tr>
        </thead>
        <tbody>
          {expoDetails.map((expo, idx) => (
            <tr key={expo._id}>
              <th>{idx + 1}</th>
                <td>{expo.expo_title}</td>
                <td>{expo.expo_date}</td>
                <td>{expo.expo_location}</td>
                <td>{expo.expo_description}</td>
                <td>{expo.expo_theme}</td>    
                <td className='flex gap-2'>
                <Link to={`/dashboard/editExpoDetails/${expo._id}`} className="btn btn-soft btn-info"  >Edit</Link>
                <button className="btn btn-soft btn-error" onClick={() => handleDelete(expo._id)}>Delete</button>
              </td>
            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
}

export default ViewExpoDetails
