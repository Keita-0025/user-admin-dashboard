import { memo, useState, useCallback } from "react";
import { Center, Flex, Spinner } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { LoginErrorModal } from "../components/LoginErrorModal";
import { useLogin } from "../hooks/useLogin";

export const Login = memo(() => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { login, error, resetError } = useLogin(setIsLoading);

  const handleLogin = useCallback(
    async (id: string, email: string) => {
      const success = await login(id, email);
      if (success) {
        navigate("/home");
      }
    },
    [login, navigate]
  );

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50">
      {isLoading ? (
        <Center>
          <Spinner size="xl" color="teal.500" />
        </Center>
      ) : (
        <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
      )}
      <LoginErrorModal
        isOpen={error !== null}
        message={error ?? ""}
        onClose={resetError}
      />
    </Flex>
  );
});
