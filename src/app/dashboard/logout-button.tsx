"use client";

import { signOut } from "next-auth/react";
import { Button } from "@radix-ui/themes";

export default function LogoutButton() {
  return (
    <Button
      color="red"
      onClick={() => signOut({ callbackUrl: "/auth/login" })}
    >
      Cerrar sesión
    </Button>
  );
}
