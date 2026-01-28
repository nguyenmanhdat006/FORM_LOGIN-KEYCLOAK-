import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Snackbar,
  Alert,
  Container,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [snackSeverity, setSnackSeverity] = useState("info");
  const [snackBarOpen, setSnackBarOpen] = useState(false);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  const handleCloseSnackBar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackBarOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      if (!username || !password) {
        setSnackSeverity("error");
        setSnackBarMessage("Vui lòng nhập tên đăng nhập và mật khẩu");
        setSnackBarOpen(true);
        return;
      }

      // TODO: Gọi API đăng nhập tại đây
      setSnackSeverity("success");
      setSnackBarMessage("Đăng nhập thành công!");
      setSnackBarOpen(true);
    } catch (error) {
      setSnackSeverity("error");
      setSnackBarMessage("Đăng nhập thất bại");
      setSnackBarOpen(true);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Card sx={{ width: "100%", maxWidth: 400 }}>
          <CardContent>
            <Typography variant="h5" component="h2" sx={{ marginBottom: 3, textAlign: "center" }}>
              Đăng Nhập
            </Typography>

            <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                label="Tên đăng nhập"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                fullWidth
                required
              />

              <TextField
                label="Mật khẩu"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
              />

              <Button type="submit" variant="contained" color="primary" fullWidth>
                Đăng Nhập
              </Button>

              <Button
                variant="text"
                color="primary"
                fullWidth
                onClick={() => navigate("/registration")}
              >
                Chưa có tài khoản? Đăng ký ngay
              </Button>

              <Button
                variant="text"
                color="secondary"
                fullWidth
                onClick={() => navigate("/")}
              >
                Quay lại
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Snackbar
        open={snackBarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackBar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackBar} severity={snackSeverity} sx={{ width: "100%" }}>
          {snackBarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}
