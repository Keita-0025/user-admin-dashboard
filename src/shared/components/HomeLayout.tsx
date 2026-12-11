import { memo } from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import { Header } from "./Header";

export const HomeLayout = memo(() => {
  return (
    <Box bg="gray.50" minH="100vh">
      <Header />
      <Box as="main" maxW="1200px" mx="auto" px={6} py={8}>
        <Outlet />
      </Box>
    </Box>
  );
});
