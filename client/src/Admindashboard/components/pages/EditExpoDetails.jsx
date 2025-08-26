import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const EditExpoDetails = () => {
  const { id } = useParams(); // Get expo ID from URL

  const [editExpoId, setEditExpoId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editTheme, setEditTheme] = useState('');

  // Fetch expo details on component mount
  useEffect(() => {
    const fetchExpoDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:2000/getExpoDetails/${id}`); // Replace with actual endpoint
        const data = await res.json();
        setEditExpoId(data._id);
        setEditTitle(data.title);
        setEditDate(data.date);
        setEditLocation(data.location);
        setEditDescription(data.description);
        setEditTheme(data.theme);
      } catch (error) {
        console.error('Error fetching expo details:', error);
      }
    };

    fetchExpoDetails();
  }, [id]);

  // Handle form submission
  const handleEdit = async (e) => {
    e.preventDefault();

    const updatedExpo = {
      title: editTitle,
      date: editDate,
      location: editLocation,
      description: editDescription,
      theme: editTheme,
    };

    try {
      const response = await axios.put(`http://localhost:2000/updateExpo/${id}`, {updatedExpo});
      console.log(response);
    } catch (error) {
      console.error('Error updating expo:', error);
    }
  };

  return (
    <form onSubmit={handleEdit}>
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Edit Expo Details</legend>
        <input type="hidden" value={editExpoId} readOnly />

        <label className="label">Expo Title</label>
        <input type="text" className="input" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />

        <label className="label">Expo Date</label>
        <input type="date" className="input" value={editDate} onChange={(e) => setEditDate(e.target.value)} />

        <label className="label">Expo Location</label>
        <input type="text" className="input" value={editLocation} onChange={(e) => setEditLocation(e.target.value)} />

        <label className="label">Expo Description</label>
        <input type="text" className="input" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />

        <label className="label">Expo Theme</label>
        <input type="text" className="input" value={editTheme} onChange={(e) => setEditTheme(e.target.value)} />

        <button type="submit" className="btn btn-neutral mt-4">Save Changes</button>
      </fieldset>
    </form>
  );
};

export default EditExpoDetails;
