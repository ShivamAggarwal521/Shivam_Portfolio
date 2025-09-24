import React, { useEffect, useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Typography,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  CircularProgress,
  IconButton,
} from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
// import ChatEmbed from './ChatEmbed';

const themeDark = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#0a0a0a", paper: "#111" },
    text: { primary: "#ffffff", secondary: "#a0a0a0" },
    primary: { main: "#00d4ff" },
    secondary: { main: "#8b5cf6" },
  },
  typography: { fontFamily: "Inter, sans-serif" },
});

const skills = {
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3", "Material-UI"],
  Backend: ["Node.js", "Express.js", "RESTful APIs", "MongoDB"],
  "Tools & Tech": ["Git", "GitHub", "Vercel", "WebSocket", "Chart.js"],
  Practices: ["Agile", "UAT", "Responsive Design", "API Integration"],
};

const experiences = [
  {
    title: "Frontend Developer",
    company: "TRAMO Technolab Pvt. Ltd.",
    duration: "Present • On-Site Noida",
    points: [
      "Boosted UI responsiveness by 25% through complex bug resolution",
      "Built Vouchers web application using React and MUI",
      "Designed Fraud Detection Portal with WebSocket and Chart.js",
      "Improved load times by 30% via API optimization",
      "Led Agile teams with daily stand-ups",
    ],
  },
  {
    title: "Web Developer",
    company: "QSpider",
    duration: "June 2024 - April 2025 • Noida",
    points: [
      "Built responsive websites using React and Bootstrap 5",
      "Created SPAs with React Router and Axios",
      "Developed REST APIs with Node.js and JWT Auth",
      "Used MongoDB with Mongoose for schema design",
    ],
  },
  {
    title: "Business Analyst Intern",
    company: "7techies Pvt ltd",
    duration: "Nov 2023 - Jan 2024 • Rohini",
    points: [
      "Coordinated requirements with teams",
      "Assisted in process mapping and UAT",
      "Reported 20+ bugs using Trello and Excel",
      "Refined documentation and testing protocols",
    ],
  },
];

const projects = [
  {
    title: "Expense Tracker",
    description:
      "A finance tracking app with React, featuring dynamic charts and CSV/PDF exports.",
    tech: ["React", "Chart.js", "CSS3", "JavaScript"],
    achievements: [
      "Categorized transactions with pie charts",
      "Filters, search, CSV/PDF export",
      "Fully responsive UI",
    ],
  },
  {
    title: "Reply-Charm (ChatGPT Clone)",
    description:
      "A GPT-powered chatbot with tabbed UI, voice input, and persistent chat history.",
    tech: ["React", "Express.js", "OpenAI API", "Node.js", "CSS3"],
    achievements: [
      "Multi-tab chat interface with note-taking",
      "Voice input, theme-switching, and history",
      "Debounced API calls and advanced error handling",
    ],
  },
];

export default function App() {
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [typingText, setTypingText] = useState("");
  const [loading, setLoading] = useState(true);
  const [chatbotVisible, setChatbotVisible] = useState(false);

  const texts = [
    "Software Engineer",
    "Frontend Developer",
    "React.js Specialist",
    "UI/UX Enthusiast",
    "Problem Solver",
  ];

  useEffect(() => {
    let index = 0;
    let char = 0;
    let isDeleting = false;

    const type = () => {
      const current = texts[index];
      if (isDeleting) {
        char--;
        setTypingText(current.substring(0, char));
      } else {
        char++;
        setTypingText(current.substring(0, char));
      }

      if (!isDeleting && char === current.length) {
        isDeleting = true;
        setTimeout(type, 1500);
      } else if (isDeleting && char === 0) {
        isDeleting = false;
        index = (index + 1) % texts.length;
        setTimeout(type, 500);
      } else {
        setTimeout(type, isDeleting ? 50 : 100);
      }
    };

    setTimeout(type, 1000);
  }, []);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1200);
  }, []);

  const toggleTheme = () =>
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeProvider
      theme={createTheme({
        ...themeDark,
        palette: { ...themeDark.palette, mode: themeMode },
      })}
    >
      <CssBaseline />
      {loading ? (
        <Box
          height="100vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          {/* Theme Toggle Button */}
          <Box position="fixed" top={16} left={16} zIndex={1000}>
            <IconButton onClick={toggleTheme} color="inherit">
              {themeMode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>

          {/* Hero Section */}
          <Box id="hero" textAlign="center" py={12}>
            <Typography
              variant="h2"
              fontWeight="bold"
              sx={{
                background: "linear-gradient(45deg, #00d4ff, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Shivam Aggarwal
            </Typography>
            <Typography
              variant="h5"
              mt={2}
              sx={{
                fontFamily: "JetBrains Mono, monospace",
                borderRight: "2px solid #00d4ff",
                display: "inline-block",
              }}
            >
              {typingText}
            </Typography>
            <Box
              mt={4}
              display="flex"
              justifyContent="center"
              gap={2}
              flexWrap="wrap"
            >
              <Button variant="contained" color="primary" href="#contact">
                Let's Connect
              </Button>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => alert("Replace with your resume link")}
              >
                Download Resume
              </Button>
            </Box>
          </Box>

          {/* About Section */}
          <Container id="about" sx={{ py: 10 }}>
            <Typography
              variant="h4"
              mb={4}
              sx={{
                background: "linear-gradient(45deg, #10b981, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              About Me
            </Typography>
            <Typography color="text.secondary" mb={3}>
              I'm a passionate Software Engineer focused on creating intuitive
              UIs with React.js. Currently building impactful products.
            </Typography>
            <Grid container spacing={3}>
              {Object.entries(skills).map(([category, list]) => (
                <Grid item xs={12} md={6} key={category}>
                  <Paper sx={{ p: 2, background: "#1a1a1a" }}>
                    <Typography color="primary" fontWeight={600} mb={1}>
                      {category}
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {list.map((skill) => (
                        <Chip key={skill} label={skill} color="secondary" />
                      ))}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>

          {/* Experience Section */}
          <Container id="experience" sx={{ py: 10 }}>
            <Typography
              variant="h4"
              mb={4}
              sx={{
                background: "linear-gradient(45deg, #f472b6, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Experience
            </Typography>
            <Box>
              {experiences.map((exp, i) => (
                <Paper key={i} sx={{ p: 3, mb: 3, background: "#1a1a1a" }}>
                  <Typography variant="h6" color="primary">
                    {exp.title}
                  </Typography>
                  <Typography>{exp.company}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {exp.duration}
                  </Typography>
                  <ul style={{ marginTop: 10 }}>
                    {exp.points.map((pt, idx) => (
                      <li key={idx} style={{ color: "#a0a0a0" }}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Paper>
              ))}
            </Box>
          </Container>

          {/* Projects Section */}
          <Container id="projects" sx={{ py: 10 }}>
            <Typography
              variant="h4"
              mb={4}
              sx={{
                background: "linear-gradient(45deg, #f093fb, #f5576c)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Featured Projects
            </Typography>
            <Grid container spacing={3}>
              {projects.map((project, i) => (
                <Grid item xs={12} md={6} key={i}>
                  <Paper sx={{ p: 3, background: "#1a1a1a" }}>
                    <Typography variant="h6" color="primary">
                      {project.title}
                    </Typography>
                    <Typography color="text.secondary" my={1}>
                      {project.description}
                    </Typography>
                    <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                      {project.tech.map((tech) => (
                        <Chip key={tech} label={tech} color="success" />
                      ))}
                    </Box>
                    <ul>
                      {project.achievements.map((pt, idx) => (
                        <li key={idx} style={{ color: "#a0a0a0" }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>

          {/* Contact Section */}
          <Container id="contact" sx={{ py: 10, textAlign: "center" }}>
            <Typography
              variant="h4"
              mb={4}
              sx={{
                background: "linear-gradient(45deg, #10b981, #00d4ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Let's Connect
            </Typography>
            <Typography color="text.secondary" mb={4}>
              Ready to build something amazing? Reach out!
            </Typography>
            <Grid container spacing={3} justifyContent="center">
              <Grid item>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6">📧 Email</Typography>
                  <Typography>aggarwalshivam002@gmail.com</Typography>
                </Paper>
              </Grid>
              <Grid item>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6">📱 Phone</Typography>
                  <Typography>+91 9717032852</Typography>
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>
      )}
      {/* Chatbot Section */}
      {/* <Box
        sx={{
          position: "fixed",
          bottom: 30,
          right: 20,
          width: 550,
          height: 700,
          borderRadius: "12px",
          overflow: "hidden", // This hides any overflow
          zIndex: 1000,
          backgroundColor: "transparent",
          // boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
          // Add these properties to ensure no scrollbars
          "& iframe": {
            scrollbarWidth: "none", // Firefox
            msOverflowStyle: "none", // IE/Edge
            "&::-webkit-scrollbar": {
              // Chrome, Safari, Opera
              display: "none",
            },
          },
        }}
      >
        <iframe
          src="https://21e538c6892e.ngrok-free.app"
          width="100%"
          height="100%"
          style={{
            border: "none",
            display: "block", // Removes any default margins
            overflow: "hidden", // Additional overflow hidden
          }}
          title="Chatbot"
          scrolling="no" // Explicitly disable scrolling
        />
      </Box> */}
      {/* <Box
        sx={{
          position: "fixed", // keeps it on top of the page
          bottom: 30, // distance from bottom
          right: 20, // distance from right
          width: 550, // set fixed width
          height: 700, // set fixed height
          // border: "2px solid #333",
          // borderRadius: "12px",
          overflow: "hidden",
          zIndex: 1000, // ensure it's above other content
          backgroundColor: "transparent",
          // boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        <iframe
          src=" https://cfa598f7e5f5.ngrok-free.app"
          width="100%"
          height="100%"
          style={{ border: "none" }}
          title="Chatbot"
        />
      </Box> */}
    </ThemeProvider>
  );
}
