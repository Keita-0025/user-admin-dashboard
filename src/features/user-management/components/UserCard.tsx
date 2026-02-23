import { memo } from "react";
import { Avatar, Card, Heading, HStack, Text, Stack } from "@chakra-ui/react";
import type { JsonPlaceholderUser } from "../../../shared/types";

type UserCardProps = {
  user: JsonPlaceholderUser;
};

export const UserCard = memo(({ user }: UserCardProps) => {
  return (
    <Card.Root boxShadow="md">
      <Card.Header>
        <HStack gap={3}>
          <Avatar.Root size="lg">
            <Avatar.Image src={`https://i.pravatar.cc/150?img=${user.id}`} />
            <Avatar.Fallback name={user.name} />
          </Avatar.Root>
          <Stack gap={0}>
            <Heading size="md">{user.name}</Heading>
            <Text color="gray.500" fontSize="sm">
              @{user.username}
            </Text>
          </Stack>
        </HStack>
      </Card.Header>
      <Card.Body>
        <Stack gap={2}>
          <Text fontSize="sm">{user.email}</Text>
          <Text fontSize="sm" color="gray.600">
            {user.company.name}
          </Text>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
});
