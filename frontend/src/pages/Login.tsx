import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  TextField,
  Container,
  Paper,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useLoginUser } from "../hooks/useLoginUser";

interface LoginFormInputs {
  email: string;
  password: string;
}

export const Login: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormInputs>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [successMessage, setSuccessMessage] = useState("");
  const loginMutation = useLoginUser();

  const onSubmit = (data: LoginFormInputs) => {
    setSuccessMessage("");
    loginMutation.mutate(data, {
      onSuccess: (response) => {
        setSuccessMessage(`Login successful! Welcome, ${response.user.email}`);
        reset();
        setTimeout(() => setSuccessMessage(""), 3000);
      },
    });
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Login
        </Typography>

        {successMessage && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {successMessage}
          </Alert>
        )}

        {loginMutation.error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {(loginMutation.error as any)?.response?.data?.message ||
              "Invalid email or password"}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            type="email"
            autoComplete="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            margin="normal"
            required
            fullWidth
            id="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            {...register("password", {
              required: "Password is required",
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
            disabled={loginMutation.isLoading}
          >
            {loginMutation.isLoading ? <CircularProgress size={24} /> : "Login"}
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 2 }}>
            Don't have an account?{" "}
            <a
              href="/signup"
              style={{ color: "#1976d2", textDecoration: "none" }}
            >
              Sign up here
            </a>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};
