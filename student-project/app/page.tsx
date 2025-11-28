export default function Student() {
  const student = {
    name: "Shaik Afrin",
    roll: "2400030671",
    department: "Computer Science",
    profileImage: "/profile.jpg",
  };

  return (
    <div style={{
      maxWidth: "350px",
      margin: "40px auto",
      padding: "20px",
      borderRadius: "15px",
      background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)", 
      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)", 
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      color: "#fff", 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      
      <img
        src={student.profileImage}
        alt="Profile"
        width="150"
        height="150"
        style={{ borderRadius: "50%", marginBottom: "20px", border: "3px solid #fff" }}
      />

      <h2 style={{ marginBottom: "10px" }}>STUDENT DETAILS</h2>
      <p><strong>Name :</strong> {student.name}</p>
      <p><strong>Roll Number :</strong> {student.roll}</p>
      <p><strong>Department :</strong> {student.department}</p>
    </div>
  );
}
