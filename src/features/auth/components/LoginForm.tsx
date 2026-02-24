import { memo, useState, useCallback, type ChangeEvent } from "react";
import { Card, Heading, Stack } from "@chakra-ui/react";
import { PrimaryButton } from "../../../shared/components/PrimaryButton";
import { PrimaryInput } from "../../../shared/components/PrimaryInput";

type LoginFormProps = {
  onSubmit: (id: string, email: string) => void;
  isLoading: boolean;
};

export const LoginForm = memo(({ onSubmit, isLoading }: LoginFormProps) => {
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");

  const handleIdChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setId(e.target.value);
  }, []);

  const handleEmailChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  const handleSubmit = useCallback(() => {
    onSubmit(id, email);
  }, [id, email, onSubmit]);

  return (
    <Card.Root w="sm" p={6} boxShadow="lg" borderRadius="xl">
      <Card.Header>
        <Heading size="lg" textAlign="center">
          ユーザー管理アプリ
        </Heading>
      </Card.Header>
      <Card.Body>
        <Stack gap={4}>
          <PrimaryInput
            placeholder="ユーザーID"
            value={id}
            onChange={handleIdChange}
          />
          <PrimaryInput
            placeholder="メールアドレス"
            type="email"
            value={email}
            onChange={handleEmailChange}
          />
          <PrimaryButton
            colorPalette="teal"
            onClick={handleSubmit}
            disabled={isLoading}
            loading={isLoading}
            loadingText="ログイン中"
          >
            ログイン
          </PrimaryButton>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
});
