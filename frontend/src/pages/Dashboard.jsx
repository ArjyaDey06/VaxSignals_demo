import { useState } from "react";

const Dashboard = () => {
  const [batches, setBatches] = useState([]);

  const uploadCSV = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/uploadCSV", {
      method: "POST",
      credentials: "include", // IMPORTANT
      body: formData,
    });

    const data = await res.json();
    console.log("RESPONSE:", data);
    setBatches(data);
  };

  return (
    <div>
      <h2>VaxSignals HQ Dashboard</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => uploadCSV(e.target.files[0])}
      />

      {batches.length > 0 && (
        <table border="1">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Vaccine</th>
              <th>Risk</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b, i) => (
              <tr key={i}>
                <td>{b.batch_id}</td>
                <td>{b.vaccine_name}</td>
                <td>{b.risk ?? b.risk_level}</td>
                <td>{b.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;
