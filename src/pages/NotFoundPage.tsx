import { memo } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Flex, Heading, Link, Stack, Text } from "@chakra-ui/react";

export const NotFoundPage = memo(() => {
  return (
    <Flex minH="50vh" align="center" justify="center">
      <Stack textAlign="center" gap={4}>
        <Heading size="2xl">404</Heading>
        <Text color="gray.500">ページが見つかりません</Text>
        <Link asChild colorPalette="teal">
          <RouterLink to="/">ログインに戻る</RouterLink>
        </Link>
      </Stack>
    </Flex>
  );
});
