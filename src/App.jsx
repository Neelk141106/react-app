import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [course, setCourse] = useState("");
  const [show, setShow] = useState(false);

  function submit() {
    setShow(true);
  }

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <h1>Student Form</h1>

      <form>
        <label>Name: </label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <br /><br />

        <label>Age: </label>
        <input value={age} onChange={(e) => setAge(e.target.value)} />
        <br /><br />

        <label>Email: </label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        <br /><br />

        <label>Phone: </label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} />
        <br /><br />

        <label>City: </label>
        <input value={city} onChange={(e) => setCity(e.target.value)} />
        <br /><br />

        <label>Course: </label>
        <input value={course} onChange={(e) => setCourse(e.target.value)} />
        <br /><br />

        <button type="button" onClick={submit}>Submit</button>
      </form>

      {show && (
        <div>
          <h2>Student Details</h2>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Email: {email}</p>
          <p>Phone: {phone}</p>
          <p>City: {city}</p>
          <p>Course: {course}</p>
        </div>
      )}
    </div>
  );
}

export default App;