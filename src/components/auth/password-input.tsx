"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

type PasswordInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "className"
> & {
  /** Names the eye button for screen readers, such as "Show password". */
  label?: string;
};

/** A password field with an eye button that shows or hides the text. */
export function PasswordInput({
  label = "password",
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <InputGroup className="h-10 pointer-coarse:h-11">
      <InputGroupInput
        type={visible ? "text" : "password"}
        autoCapitalize="none"
        spellCheck={false}
        className="h-full"
        {...props}
      />
      <InputGroupAddon align="inline-end" className="py-0">
        <InputGroupButton
          size="icon-sm"
          aria-label={`${visible ? "Hide" : "Show"} ${label}`}
          onClick={() => setVisible(!visible)}
          className="pointer-coarse:size-11"
        >
          {visible ? <EyeOffIcon /> : <EyeIcon />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
