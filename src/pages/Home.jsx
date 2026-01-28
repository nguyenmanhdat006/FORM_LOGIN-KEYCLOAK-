import { Box, Button, Container, Typography, Alert, CircularProgress, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import keycloak from "../auth/keycloak";
import httpClient from "../configurations/httpClient";

export default function Home() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const accessToken = keycloak.token;
      if (!accessToken) {
        setError("Không có access token. Vui lòng đăng nhập lại.");
        return;
      }

      const response = await httpClient.get("http://localhost:8000/api/v1/auth/me", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      setUserInfo(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Lỗi khi lấy thông tin người dùng");
      console.error("Error fetching user info:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          gap: 3,
        }}
      >
        <Typography variant="h3" component="h1" sx={{ textAlign: "center", marginBottom: 4 }}>
          Chào mừng đến với ứng dụng của chúng tôi
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          onClick={() => keycloak.login()}
          sx={{ py: 1.5, fontSize: "1.1rem" }}
        >
          Đăng Nhập
        </Button>

        <Button
          variant="contained"
          color="success"
          size="large"
          fullWidth
          onClick={fetchUserInfo}
          disabled={loading}
          sx={{ py: 1.5, fontSize: "1.1rem" }}
        >
          {loading ? <CircularProgress size={24} sx={{ color: "white" }} /> : "Lấy Thông Tin Người Dùng"}
        </Button>

        {error && (
          <Alert severity="error" sx={{ width: "100%" }}>
            {error}
          </Alert>
        )}

        {userInfo && (
          <Paper
            sx={{
              width: "100%",
              padding: 2,
              backgroundColor: "#f5f5f5",
              border: "1px solid #ddd",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" sx={{ marginBottom: 1, fontWeight: "bold" }}>
              Thông tin người dùng:
            </Typography>
            <Box sx={{ whiteSpace: "pre-wrap", fontFamily: "monospace", fontSize: "0.9rem" }}>
              {JSON.stringify(userInfo, null, 2)}
            </Box>
          </Paper>
        )}

        {/* <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          onClick={() => navigate("/login")}
          sx={{ py: 1.5, fontSize: "1.1rem" }}
        >
          Đăng Nhập
        </Button> */}

        <Button
          variant="outlined"
          color="primary"
          size="large"
          fullWidth
          onClick={() => navigate("/registration")}
          sx={{ py: 1.5, fontSize: "1.1rem" }}
        >
          Đăng Ký
        </Button>

        <Button
          variant="outlined"
          color="error"
          size="large"
          fullWidth
          onClick={() => keycloak.logout()}
          sx={{ py: 1.5, fontSize: "1.1rem" }}
        >
          Đăng Xuất
        </Button>
      </Box>
    </Container>
  );
}
