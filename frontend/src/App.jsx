import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import StudentList from './Pages/StudentList';
import StudentForm from './Pages/StudentForm';

// import StudentForm from './pages/StudentForm';

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <header>
        <h1>Student Management</h1>
        <nav>
          <Link to="/">List</Link> | <Link to="/add">Add Student</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add" element={<StudentForm />} />
        <Route path="/edit/:id" element={<StudentForm />} />
      </Routes>
    </div>
  );
}
