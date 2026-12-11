import { memo, type ReactNode } from "react";
import { Button, type ButtonProps } from "@chakra-ui/react";

type PrimaryButtonProps = {
  children: ReactNode;
  colorPalette?: ButtonProps["colorPalette"];
  size?: ButtonProps["size"];
  onClick?: () => void;
  w?: ButtonProps["w"];
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
} & Omit<ButtonProps, "children" | "colorPalette" | "size">;

export const PrimaryButton = memo(
  ({
    children,
    colorPalette = "teal",
    size = "md",
    onClick,
    w = "full",
    disabled = false,
    loading = false,
    loadingText,
    ...rest
  }: PrimaryButtonProps) => {
    return (
      <Button
        variant="solid"
        colorPalette={colorPalette}
        size={size}
        w={w}
        onClick={onClick}
        disabled={disabled}
        loading={loading}
        loadingText={loadingText}
        {...rest}
      >
        {children}
      </Button>
    );
  }
);
