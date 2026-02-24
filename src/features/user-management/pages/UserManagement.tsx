import { memo, useState, useCallback } from "react";
import { Box, Heading, SimpleGrid, Spinner, Text } from "@chakra-ui/react";
import type { JsonPlaceholderUser } from "../../../shared/types";
import { useUsers } from "../hooks/useUsers";
import { UserCard } from "../components/UserCard";
import { UserDetailModal } from "../components/UserDetailModal";

export const UserManagement = memo(() => {
  const { users, isLoading, error, updateUser } = useUsers();
  const [selectedUser, setSelectedUser] = useState<JsonPlaceholderUser | null>(
    null
  );

  const handleUserUpdated = useCallback(
    (updatedUser: JsonPlaceholderUser) => {
      updateUser(updatedUser);
      setSelectedUser(updatedUser);
    },
    [updateUser]
  );

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" h="50vh">
        <Spinner size="xl" />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={6}>
        <Text color="red.500">{error}</Text>
      </Box>
    );
  }

  return (
    <Box p={6}>
      <Heading size="lg" mb={6}>
        ユーザー一覧
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => setSelectedUser(user)}
          />
        ))}
      </SimpleGrid>
      <UserDetailModal
        user={selectedUser}
        isOpen={selectedUser !== null}
        onClose={() => setSelectedUser(null)}
        onUserUpdated={handleUserUpdated}
      />
    </Box>
  );
});
