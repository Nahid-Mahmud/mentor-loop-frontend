import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/format";
import type { User } from "@/types";

type UserAvatarProps = {
  user: Pick<User, "name" | "photoUrl">;
  /** "xl" is for the profile form. */
  size?: "default" | "lg" | "xl";
};

/**
 * The photo of a user, or their initials when there is no photo or it does not load.
 * Screen readers skip it, so always show the name or a label next to it.
 */
export function UserAvatar({ user, size = "default" }: UserAvatarProps) {
  const isXl = size === "xl";

  return (
    <Avatar
      size={isXl ? "lg" : size}
      className={cn(isXl && "data-[size=lg]:size-20")}
      aria-hidden="true"
    >
      {user?.photoUrl && <AvatarImage src={user.photoUrl} alt="" />}
      <AvatarFallback className={cn(isXl && "text-2xl")}>
        {getInitials(user.name)}
      </AvatarFallback>
    </Avatar>
  );
}
