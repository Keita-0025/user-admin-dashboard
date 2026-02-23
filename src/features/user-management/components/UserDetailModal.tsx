import { memo } from "react";
import {
  Avatar,
  Dialog,
  HStack,
  Heading,
  Portal,
  Stack,
  Text,
} from "@chakra-ui/react";
import type { JsonPlaceholderUser } from "../../../shared/types";

type UserDetailModalProps = {
  user: JsonPlaceholderUser | null;
  isOpen: boolean;
  onClose: () => void;
};

export const UserDetailModal = memo(
  ({ user, isOpen, onClose }: UserDetailModalProps) => {
    if (!user) return null;

    return (
      <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <HStack gap={3}>
                  <Avatar.Root size="lg">
                    <Avatar.Image
                      src={`https://i.pravatar.cc/150?img=${user.id}`}
                    />
                    <Avatar.Fallback name={user.name} />
                  </Avatar.Root>
                  <Stack gap={0}>
                    <Heading size="md">{user.name}</Heading>
                    <Text color="gray.500" fontSize="sm">
                      @{user.username}
                    </Text>
                  </Stack>
                </HStack>
              </Dialog.Header>
              <Dialog.Body>
                <Stack gap={4}>
                  <Stack gap={1}>
                    <Heading size="sm">連絡先</Heading>
                    <Text fontSize="sm">Email: {user.email}</Text>
                    <Text fontSize="sm">Phone: {user.phone}</Text>
                    <Text fontSize="sm">Website: {user.website}</Text>
                  </Stack>
                  <Stack gap={1}>
                    <Heading size="sm">住所</Heading>
                    <Text fontSize="sm">
                      {user.address.street}, {user.address.suite}
                    </Text>
                    <Text fontSize="sm">
                      {user.address.city} {user.address.zipcode}
                    </Text>
                  </Stack>
                  <Stack gap={1}>
                    <Heading size="sm">会社</Heading>
                    <Text fontSize="sm">{user.company.name}</Text>
                    <Text fontSize="sm" color="gray.600">
                      {user.company.catchPhrase}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      {user.company.bs}
                    </Text>
                  </Stack>
                </Stack>
              </Dialog.Body>
              <Dialog.CloseTrigger />
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    );
  }
);
