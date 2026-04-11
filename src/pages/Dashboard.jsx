import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // Temporary user data (later JWT se aayega)
  const user = {
    name: "Ritik",
    email: "ritik123@gmail.com"
  };

  const handleLogout = () => {
    alert("Logged out successfully 👋");
    navigate("/login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Welcome, {user.name} 👋</h2>

        <div style={styles.info}>
          <p><strong>Email:</strong> {user.email}</p>
        </div>

        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    width: "350px",
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
  },
  info: {
    margin: "20px 0"
  },
  button: {
    padding: "12px",
    width: "100%",
    background: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Dashboard;