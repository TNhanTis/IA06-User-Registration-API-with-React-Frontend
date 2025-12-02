import React from "react";
import { Container, Paper, Typography, Box, Button } from "@mui/material";

export const Home: React.FC = () => {
  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          Welcome to User Registration System
        </Typography>

        <Typography variant="h6" paragraph align="center" sx={{ mt: 4, mb: 4 }}>
          Manage your account securely and easily
        </Typography>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 4 }}>
          <Button variant="contained" size="large" href="/signup">
            Sign Up
          </Button>
          <Button variant="outlined" size="large" href="/login">
            Login
          </Button>
        </Box>

        <Typography variant="body1" paragraph sx={{ mt: 4 }}>
          This application provides a secure and user-friendly platform for user
          registration and authentication. Features include:
        </Typography>

        <Typography component="div" variant="body2">
          <ul>
            <li>Easy registration with email and password</li>
            <li>Secure password hashing</li>
            <li>Form validation</li>
            <li>Responsive design</li>
            <li>Real-time feedback</li>
          </ul>
        </Typography>
      </Paper>
    </Container>
  );
};
