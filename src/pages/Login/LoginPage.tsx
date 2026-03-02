import { Paper, Stack, Typography } from "@mui/material";
import { LoginForm } from "../../components/auth/LoginForm/LoginForm";

export function LoginPage() {
    return (
        <Paper elevation={0} sx={{ p: 4, border: "1px solid", borderColor: "divider" }}>
            <Stack spacing={2}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Login
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Enter your credentials to access the dashboard.
                </Typography>

                <LoginForm />
            </Stack>
        </Paper>
    );
}