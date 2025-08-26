import React from 'react'
import { useState } from 'react';
import axios from 'axios';

const AddExpoDetails = () => {
    const [title , setTitle] = useState('');
    const [date , setDate] = useState('');
    const [location , setLocation] = useState('');
    const [description , setDescription] = useState('');
    const [theme , setTheme] = useState('');

    const handleExpoSubmission = async (e) => {
        e.preventDefault();
        try{
           const response = await axios.post("http://localhost:2000/addExpoDetails", {
                title,
                date,
                location,
                description,
                theme
            });

    console.log(response);
    setTitle("");
    setDate("");
    setLocation("");
    setDescription("");
    setTheme("");

        }catch(error){
            console.error("Error adding expo details:", error);
        }
    }

  return (
    <>
   <form onSubmit={handleExpoSubmission}>
         <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
  <legend className="fieldset-legend">Page details</legend>

  <label className="label">Expo-Title</label>
  <input type="text" className="input" value={title} onChange={(e) => setTitle(e.target.value)}/>

    <label className="label">Expo-Description</label>
  <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)}/>

<label className="label">Expo-Location</label>
  <input type="text" className="input" value={location} onChange={(e) => setLocation(e.target.value)}/>

  <label className="label">Expo-Description</label>
  <input type="text" className="input" value={description} onChange={(e) => setDescription(e.target.value)}/>

  <label className="label">Expo-Theme</label>
  <input type="text" className="input" value={theme} onChange={(e) => setTheme(e.target.value)}/>

 <button className="btn btn-neutral mt-4">AddExpoDetails</button>

</fieldset>
     </form>
    </>
  )
}

export default AddExpoDetails
