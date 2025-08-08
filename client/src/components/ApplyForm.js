import { useParams } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import '../styles/applyform.css';


function ApplyForm() {
  const { jobId } = useParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    resume: null
  });

  const handleChange = (e) => {
    if (e.target.name === 'resume') {
      setForm({ ...form, resume: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    if (form.resume) formData.append('resume', form.resume);

    try {
      await axios.post(`http://localhost:5000/apply/${jobId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Application submitted successfully!');
      setForm({ name: '', email: '', resume: null });
      document.querySelector('input[name="resume"]').value = '';
    } catch (err) {
      console.error(err);
      alert('Error submitting application');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Apply for Job</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-2"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-3"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
        />
        <button className="btn btn-success" type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ApplyForm;
