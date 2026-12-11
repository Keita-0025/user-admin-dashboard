import { memo, useState, useCallback } from "react";
import { Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../components/LoginForm";
import { LoginErrorModal } from "../components/LoginErrorModal";
import { useLogin } from "../hooks/useLogin";
import { toaster } from "../../../shared/components/toaster.config";

export const Login = memo(() => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const { login, error, resetError } = useLogin(setIsLoading);

  const handleLogin = useCallback(
    async (id: string, email: string) => {
      const success = await login(id, email);
      if (success) {
        toaster.create({
          title: "ログイン成功",
          type: "success",
        });
        navigate("/home");
      }
    },
    [login, navigate],
  );

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bgGradient="to-br"
      gradientFrom="teal.50"
      gradientTo="blue.50"
    >
      <LoginForm onSubmit={handleLogin} isLoading={isLoading} />
      <LoginErrorModal
        isOpen={error !== null}
        message={error ?? ""}
        onClose={resetError}
      />
    </Flex>
  );
});
