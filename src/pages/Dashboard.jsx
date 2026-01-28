import { Box, Container, Typography, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import keycloak from "../auth/keycloak";

export default function Dashboard() {
  const [tokenInfo, setTokenInfo] = useState(null);

  useEffect(() => {
    if (keycloak.authenticated) {
      setTokenInfo({
        accessToken: keycloak.token,
        refreshToken: keycloak.refreshToken,
        parsedToken: keycloak.tokenParsed,
      });
    }
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" gutterBottom>
        🎉 Login thành công
      </Typography>

      {!tokenInfo ? (
        <Typography>Đang tải token...</Typography>
      ) : (
        <>
          <Typography variant="h6" sx={{ mt: 3 }}>
            Access Token
          </Typography>
          <Paper sx={{ p: 2, mt: 1, bgcolor: "#f5f5f5" }}>
            <Box
              component="pre"
              sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                fontSize: "0.85rem",
              }}
            >
              {tokenInfo.accessToken}
            </Box>
          </Paper>

          <Typography variant="h6" sx={{ mt: 3 }}>
            Refresh Token
          </Typography>
          <Paper sx={{ p: 2, mt: 1, bgcolor: "#f5f5f5" }}>
            <Box
              component="pre"
              sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                fontSize: "0.85rem",
              }}
            >
              {tokenInfo.refreshToken}
            </Box>
          </Paper>

          <Typography variant="h6" sx={{ mt: 3 }}>
            Parsed Token (JWT Payload)
          </Typography>
          <Paper sx={{ p: 2, mt: 1, bgcolor: "#f5f5f5" }}>
            <Box
              component="pre"
              sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-all",
                fontSize: "0.85rem",
              }}
            >
              {JSON.stringify(tokenInfo.parsedToken, null, 2)}
            </Box>
          </Paper>
        </>
      )}
    </Container>
  );
}
