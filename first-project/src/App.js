import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Card,
  TextField,
  MenuItem,
  Grid,
  Chip,
  Box
} from "@mui/material";
import { motion } from "framer-motion";

/* ================= GLOBAL ISSUE STORE ================= */
let globalIssues = [];

/* ================= NAVBAR ================= */
function Navbar() {
  const navigate = useNavigate();
  return (
    <AppBar position="static" sx={{ background: "linear-gradient(90deg,#4e73df,#1cc88a)" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          CivicConnect
        </Typography>
        <Button color="inherit" onClick={() => navigate("/")}>Login</Button>
      </Toolbar>
    </AppBar>
  );
}

/* ================= LOGIN ================= */
function Login() {
  const [role, setRole] = useState("citizen");
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Card sx={{ p: 4 }}>
          <Typography variant="h4" align="center" gutterBottom>
            CivicConnect Login
          </Typography>
          <TextField
            select
            fullWidth
            label="Select Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            sx={{ mb: 3 }}
          >
            <MenuItem value="citizen">Citizen</MenuItem>
            <MenuItem value="politician">Politician</MenuItem>
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="moderator">Moderator</MenuItem>
          </TextField>
          <Button fullWidth variant="contained" onClick={() => navigate(`/${role}`)}>
            Login
          </Button>
        </Card>
      </motion.div>
    </Container>
  );
}

/* ================= CITIZEN ================= */
function Citizen() {
  const [issues, setIssues] = useState(globalIssues);
  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    priority: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitIssue = () => {
    const newIssue = {
      id: Date.now(),
      ...form,
      status: "Open",
      response: ""
    };
    globalIssues.push(newIssue);
    setIssues([...globalIssues]);
    setForm({ title: "", category: "", description: "", priority: "" });
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>Citizen Dashboard</Typography>

      <Card sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6">Report Issue</Typography>
        <TextField fullWidth label="Title" name="title" value={form.title} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField select fullWidth label="Category" name="category" value={form.category} onChange={handleChange} sx={{ mb: 2 }}>
          <MenuItem value="Road">Road</MenuItem>
          <MenuItem value="Water">Water</MenuItem>
          <MenuItem value="Electricity">Electricity</MenuItem>
          <MenuItem value="sanitation">sanitation</MenuItem>
        </TextField>
        <TextField fullWidth multiline rows={3} label="Description" name="description" value={form.description} onChange={handleChange} sx={{ mb: 2 }} />
        <TextField select fullWidth label="Priority" name="priority" value={form.priority} onChange={handleChange} sx={{ mb: 2 }}>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </TextField>
        <Button variant="contained" fullWidth onClick={submitIssue}>Submit</Button>
      </Card>

      {issues.map(issue => (
        <Card key={issue.id} sx={{ p: 3, mb: 2 }}>
          <Typography variant="h6">{issue.title}</Typography>
          <Typography>{issue.description}</Typography>
          <Box sx={{ mt: 1 }}>
            <Chip label={issue.category} sx={{ mr: 1 }} />
            <Chip label={issue.priority} color="warning" sx={{ mr: 1 }} />
            <Chip label={issue.status} color="success" />
          </Box>
          {issue.response && (
            <Typography sx={{ mt: 1, color: "blue" }}>
              Politician Response: {issue.response}
            </Typography>
          )}
        </Card>
      ))}
    </Container>
  );
}

/* ================= POLITICIAN ================= */
function Politician() {
  const [issues, setIssues] = useState(globalIssues);

  const updateStatus = (id, status) => {
    globalIssues = globalIssues.map(issue =>
      issue.id === id ? { ...issue, status } : issue
    );
    setIssues([...globalIssues]);
  };

  const respond = (id, message) => {
    globalIssues = globalIssues.map(issue =>
      issue.id === id ? { ...issue, response: message } : issue
    );
    setIssues([...globalIssues]);
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">Politician Dashboard</Typography>

      {issues.map(issue => (
        <Card key={issue.id} sx={{ p: 3, mb: 2 }}>
          <Typography variant="h6">{issue.title}</Typography>
          <Typography>{issue.description}</Typography>
          <Box sx={{ mt: 1 }}>
            <Button size="small" onClick={() => updateStatus(issue.id, "In Progress")}>In Progress</Button>
            <Button size="small" onClick={() => updateStatus(issue.id, "Resolved")}>Resolve</Button>
          </Box>
          <TextField
            fullWidth
            size="small"
            placeholder="Respond..."
            sx={{ mt: 2 }}
            onBlur={(e) => respond(issue.id, e.target.value)}
          />
        </Card>
      ))}
    </Container>
  );
}

/* ================= ADMIN ================= */
function Admin() {
  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Card sx={{ p: 3, mt: 3 }}>
        <Typography>Total Issues: {globalIssues.length}</Typography>
        <Typography>
          Resolved: {globalIssues.filter(i => i.status === "Resolved").length}
        </Typography>
        <Typography>
          Open: {globalIssues.filter(i => i.status === "Open").length}
        </Typography>
      </Card>
    </Container>
  );
}

/* ================= MODERATOR ================= */
function Moderator() {
  const [issues, setIssues] = useState(globalIssues);

  const removeIssue = (id) => {
    globalIssues = globalIssues.filter(issue => issue.id !== id);
    setIssues([...globalIssues]);
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">Moderator Panel</Typography>

      {issues.map(issue => (
        <Card key={issue.id} sx={{ p: 3, mb: 2 }}>
          <Typography>{issue.title}</Typography>
          <Button color="error" onClick={() => removeIssue(issue.id)}>
            Remove Issue
          </Button>
        </Card>
      ))}
    </Container>
  );
}

/* ================= MAIN APP ================= */
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/citizen" element={<Citizen />} />
        <Route path="/politician" element={<Politician />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/moderator" element={<Moderator />} />
      </Routes>
    </Router>
  );
}

export default App;