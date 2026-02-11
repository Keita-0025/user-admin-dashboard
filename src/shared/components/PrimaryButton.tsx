import { memo, type ReactNode } from "react";
import { Button, type ButtonProps } from "@chakra-ui/react";

type PrimaryButtonProps = {
  children: ReactNode;
  colorPalette?: ButtonProps["colorPalette"];
  size?: ButtonProps["size"];
  onClick?: () => void;
  w?: ButtonProps["w"];
  disabled?: boolean;
} & Omit<ButtonProps, "children" | "colorPalette" | "size">;

export const PrimaryButton = memo(
  ({
    children,
    colorPalette = "teal",
    size = "md",
    onClick,
    w = "full",
    disabled = false,
    ...rest
  }: PrimaryButtonProps) => {
    return (
      <Button
        colorPalette={colorPalette}
        size={size}
        w={w}
        onClick={onClick}
        disabled={disabled}
        {...rest}
      >
        {children}
      </Button>
    );
  }
);
