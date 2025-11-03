import { Container } from "@mui/material";
import { Outlet } from "react-router";

const PageContainer = () => {
  return (
    <Container maxWidth="md">
      <Outlet />
    </Container>
  );
};

export default PageContainer;
