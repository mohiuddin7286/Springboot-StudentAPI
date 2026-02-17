import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [branch, setBranch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8080/students")
      .then(response => setStudents(response.data));
  }, []);

  const addStudent = () => {
    axios.post("http://localhost:8080/students", {
      id: students.length + 1,
      name: name,
      branch: branch
    }).then(() => window.location.reload());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Student Management</h1>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <br/><br/>
      <input placeholder="Branch" onChange={e => setBranch(e.target.value)} />
      <br/><br/>

      <button onClick={addStudent}>Add</button>

      <h3>Students List</h3>
      <ul>
        {students.map(s => (
          <li key={s.id}>{s.id} - {s.name} ({s.branch})</li>
        ))}
      </ul>
    </div>
  );
}

export default App;