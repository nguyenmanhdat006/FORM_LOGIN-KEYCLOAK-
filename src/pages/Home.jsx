import { Box, Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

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
      </Box>
    </Container>
  );
}
