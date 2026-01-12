import Link from "next/link";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <Flex align="center" justify="center" minHeight="100vh">
      <Card size="4" style={{ width: 360 }}>
        <Flex direction="column" gap="4">
          <Heading align="center">Iniciar sesión</Heading>

          <LoginForm />

          <Text size="2" align="center">
            ¿No tienes cuenta?{" "}
            <Link href="/auth/register">
              <Text color="blue" weight="bold">
                Regístrate
              </Text>
            </Link>
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
}
