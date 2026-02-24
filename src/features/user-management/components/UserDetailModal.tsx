import { memo, useCallback, useRef, useState } from "react";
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
import { useAuth } from "../../../shared/hooks/useAuth";
import { PrimaryButton } from "../../../shared/components/PrimaryButton";
import { useUpdateUser } from "../hooks/useUpdateUser";
import { UserEditForm } from "./UserEditForm";

type UserDetailModalProps = {
  user: JsonPlaceholderUser | null;
  isOpen: boolean;
  onClose: () => void;
  onUserUpdated: (user: JsonPlaceholderUser) => void;
};

export const UserDetailModal = memo(
  ({ user, isOpen, onClose, onUserUpdated }: UserDetailModalProps) => {
    const { currentUser } = useAuth();
    const { updateUser, isUpdating } = useUpdateUser();
    const [isEditing, setIsEditing] = useState(false);
    const formDataRef = useRef<JsonPlaceholderUser | null>(null);

    const handleFormChange = useCallback((data: JsonPlaceholderUser) => {
      formDataRef.current = data;
    }, []);

    if (!user) return null;

    const canEdit =
      currentUser !== null &&
      (currentUser.id === 1 || currentUser.id === user.id);

    const handleClose = () => {
      setIsEditing(false);
      onClose();
    };

    const handleSave = async () => {
      if (!formDataRef.current) return;
      const result = await updateUser(formDataRef.current);
      if (result) {
        onUserUpdated(result);
        setIsEditing(false);
      }
    };

    return (
      <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && handleClose()}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content maxH="85vh">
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
              <Dialog.Body overflowY="auto">
                {isEditing ? (
                  <UserEditForm
                    user={user}
                    onFormChange={handleFormChange}
                  />
                ) : (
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
                )}
              </Dialog.Body>
              {canEdit && (
                <Dialog.Footer>
                  {isEditing ? (
                    <HStack gap={3}>
                      <PrimaryButton
                        colorPalette="gray"
                        onClick={() => setIsEditing(false)}
                        disabled={isUpdating}
                        w="auto"
                      >
                        キャンセル
                      </PrimaryButton>
                      <PrimaryButton
                        onClick={handleSave}
                        loading={isUpdating}
                        loadingText="保存中..."
                        w="auto"
                      >
                        保存
                      </PrimaryButton>
                    </HStack>
                  ) : (
                    <PrimaryButton
                      onClick={() => setIsEditing(true)}
                      w="auto"
                    >
                      編集
                    </PrimaryButton>
                  )}
                </Dialog.Footer>
              )}
              <Dialog.CloseTrigger />
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    );
  }
);
