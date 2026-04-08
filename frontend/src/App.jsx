import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");

  const [sub1, setSub1] = useState("");
  const [sub2, setSub2] = useState("");
  const [sub3, setSub3] = useState("");
  const [sub4, setSub4] = useState("");
  const [sub5, setSub5] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get("http://127.0.0.1:8000/api/students/");
    setStudents(res.data);
  };

  const addOrUpdateStudent = async () => {
    const data = {
      name,
      roll_no: roll,
      sub1,
      sub2,
      sub3,
      sub4,
      sub5,
    };

    if (editId) {
      await axios.put(`http://127.0.0.1:8000/api/students/${editId}/`, data);
      setEditId(null);
    } else {
      await axios.post("http://127.0.0.1:8000/api/students/", data);
    }

    // clear inputs
    setName("");
    setRoll("");
    setSub1("");
    setSub2("");
    setSub3("");
    setSub4("");
    setSub5("");

    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://127.0.0.1:8000/api/students/${id}/`);
    fetchStudents();
  };

  const editStudent = (s) => {
    setName(s.name);
    setRoll(s.roll_no);
    setSub1(s.sub1);
    setSub2(s.sub2);
    setSub3(s.sub3);
    setSub4(s.sub4);
    setSub5(s.sub5);
    setEditId(s.id);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🎓 Student Result System</h2>

      {/* FORM */}
      <div className="card p-3 mb-4 shadow">
        <div className="row g-2">
          <div className="col-md-2">
            <input className="form-control" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="col-md-2">
            <input className="form-control" placeholder="Roll No" value={roll} onChange={(e) => setRoll(e.target.value)} />
          </div>

          <div className="col-md-1">
            <input className="form-control" placeholder="S1" value={sub1} onChange={(e) => setSub1(e.target.value)} />
          </div>

          <div className="col-md-1">
            <input className="form-control" placeholder="S2" value={sub2} onChange={(e) => setSub2(e.target.value)} />
          </div>

          <div className="col-md-1">
            <input className="form-control" placeholder="S3" value={sub3} onChange={(e) => setSub3(e.target.value)} />
          </div>

          <div className="col-md-1">
            <input className="form-control" placeholder="S4" value={sub4} onChange={(e) => setSub4(e.target.value)} />
          </div>

          <div className="col-md-1">
            <input className="form-control" placeholder="S5" value={sub5} onChange={(e) => setSub5(e.target.value)} />
          </div>

          <div className="col-md-2">
            <button className="btn btn-primary w-100" onClick={addOrUpdateStudent}>
              {editId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card p-3 shadow">
        <h5>Total Students: {students.length}</h5>

        <table className="table table-bordered mt-3 text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Roll</th>
              <th>S1</th>
              <th>S2</th>
              <th>S3</th>
              <th>S4</th>
              <th>S5</th>
              <th>Total</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.roll_no}</td>
                <td>{s.sub1}</td>
                <td>{s.sub2}</td>
                <td>{s.sub3}</td>
                <td>{s.sub4}</td>
                <td>{s.sub5}</td>
                <td><b>{s.total}</b></td>
                <td><b>{s.grade}</b></td>
                <td>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => editStudent(s)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteStudent(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;