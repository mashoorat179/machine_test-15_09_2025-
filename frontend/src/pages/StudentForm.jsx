import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchStudent, createStudent, updateStudent } from '../api';

export default function StudentForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', marks: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      fetchStudent(id)
        .then(res => setForm({ name: res.data.name, email: res.data.email, marks: res.data.marks }))
        .catch(err => { console.error(err); alert('Failed to load student'); })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || form.marks === '') {
      alert('Please fill all fields.');
      return;
    }

    try {
      const payload = { name: form.name, email: form.email, marks: parseInt(form.marks, 10) };
      if (isEdit) await updateStudent(id, payload);
      else await createStudent(payload);
      navigate('/');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data || err.message;
      alert('Submit failed: ' + JSON.stringify(msg));
    }
  };

  if (loading) return <div>Loading student...</div>;

  return (
    <div>
      <h2>{isEdit ? 'Edit Student' : 'Add Student'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Name</label><br />
          <input name="name" value={form.name} onChange={handleChange} />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Email</label><br />
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Marks</label><br />
          <input name="marks" type="number" value={form.marks || ''} onChange={handleChange} />
        </div>

        <button type="submit">{isEdit ? 'Save' : 'Add'}</button>{' '}
        <button type="button" onClick={() => navigate('/')}>Cancel</button>
      </form>
    </div>
  );
}
