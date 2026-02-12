import {
  Toaster as ChakraToaster,
  ToastRoot,
  ToastTitle,
  ToastDescription,
  ToastIndicator,
  ToastCloseTrigger,
} from "@chakra-ui/react/toast";
import { toaster } from "./toaster.config";

export const Toaster = () => (
  <ChakraToaster toaster={toaster}>
    {(toast) => (
      <ToastRoot maxW="sm">
        <ToastIndicator />
        <ToastTitle>{toast.title}</ToastTitle>
        {toast.description && (
          <ToastDescription>{toast.description}</ToastDescription>
        )}
        {toast.closable && <ToastCloseTrigger />}
      </ToastRoot>
    )}
  </ChakraToaster>
);
