import { memo, type ChangeEvent } from "react";
import { Input, type InputProps } from "@chakra-ui/react";

type PrimaryInputProps = {
  placeholder?: string;
  size?: InputProps["size"];
  type?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
} & Omit<InputProps, "placeholder" | "size" | "type">;

export const PrimaryInput = memo(
  ({
    placeholder = "",
    size = "md",
    type = "text",
    value,
    onChange,
    ...rest
  }: PrimaryInputProps) => {
    return (
      <Input
        placeholder={placeholder}
        size={size}
        type={type}
        value={value}
        onChange={onChange}
        {...rest}
      />
    );
  }
);
