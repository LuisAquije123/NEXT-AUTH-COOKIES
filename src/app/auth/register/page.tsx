import Link from "next/link";
import { Card, Flex, Heading, Text } from "@radix-ui/themes";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <Flex align="center" justify="center" minHeight="100vh">
      <Card size="4" style={{ width: 360 }}>
        <Flex direction="column" gap="4">
          <Heading align="center">Crear cuenta</Heading>

          <RegisterForm />

          <Text size="2" align="center">
            ¿Ya tienes cuenta?{" "}
            <Link href="/auth/login">
              <Text color="blue" weight="bold">
                Inicia sesión
              </Text>
            </Link>
          </Text>
        </Flex>
      </Card>
    </Flex>
  );
}
