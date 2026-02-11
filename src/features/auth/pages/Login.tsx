import { memo } from "react";
import { Flex } from "@chakra-ui/react";
import { LoginForm } from "../components/LoginForm";

export const Login = memo(() => {
  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50">
      <LoginForm />
    </Flex>
  );
});
