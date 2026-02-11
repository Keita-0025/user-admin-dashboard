import { memo } from "react";
import { Card, Flex, Heading, Stack } from "@chakra-ui/react";
import { PrimaryButton } from "../../../shared/components/PrimaryButton";
import { PrimaryInput } from "../../../shared/components/PrimaryInput";

export const Login = memo(() => {
  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.50">
      <Card.Root w="sm" p={6} boxShadow="md">
        <Card.Header>
          <Heading size="lg" textAlign="center">
            ユーザー管理アプリ
          </Heading>
        </Card.Header>
        <Card.Body>
          <Stack gap={4}>
            <PrimaryInput placeholder="ユーザーID" />
            <PrimaryInput placeholder="メールアドレス" type="email" />
            <PrimaryButton colorPalette="teal">ログイン</PrimaryButton>
          </Stack>
        </Card.Body>
      </Card.Root>
    </Flex>
  );
});
