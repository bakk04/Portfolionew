import { Button, Column, Heading, Text } from "@once-ui-system/core";

export default function NotFound() {
  return (
    <Column as="section" fill horizontal="center" vertical="center" paddingBottom="160" gap="16">
      <Text marginBottom="s" variant="display-strong-xl">
        404
      </Text>
      <Heading marginBottom="m" variant="display-default-xs">
        Page non trouvée
      </Heading>
      <Text onBackground="neutral-weak" marginBottom="l">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </Text>
      <Button href="/" variant="secondary" size="m">
        Retour à l'accueil
      </Button>
    </Column>
  );
}
