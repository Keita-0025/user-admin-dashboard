import { memo } from "react";
import { Dialog, Portal, Button, Text } from "@chakra-ui/react";

type LoginErrorModalProps = {
  isOpen: boolean;
  message: string;
  onClose: () => void;
};

export const LoginErrorModal = memo(
  ({ isOpen, message, onClose }: LoginErrorModalProps) => {
    return (
      <Dialog.Root open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title>ログインエラー</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body>
                <Text>{message}</Text>
              </Dialog.Body>
              <Dialog.Footer>
                <Button colorPalette="teal" onClick={onClose}>
                  閉じる
                </Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    );
  }
);
