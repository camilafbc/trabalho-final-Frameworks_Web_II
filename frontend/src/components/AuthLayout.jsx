import { Box, Typography } from "@mui/material";

function AuthLayout({ eyebrow, title, description, children, footer }) {
  return (
    <Box className="auth-page">
      <Box className="auth-brand">
        <Box className="brand-mark" aria-hidden="true">
          O
        </Box>
        <Typography component="span">
          Oficina<span>OS</span>
        </Typography>
      </Box>
      <Box className="auth-card">
        <Typography component="p" className="eyebrow">
          {eyebrow}
        </Typography>
        <Typography component="h1" variant="h4">
          {title}
        </Typography>
        <Typography className="auth-description">{description}</Typography>
        {children}
        <Box className="auth-footer">{footer}</Box>
      </Box>
    </Box>
  );
}

export default AuthLayout;
