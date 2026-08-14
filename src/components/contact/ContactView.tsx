"use client";

import {
  Avatar,
  Badge,
  Button,
  Column,
  Flex,
  Heading,
  Icon,
  IconButton,
  Line,
  RevealFx,
  Row,
  SmartLink,
  Tag,
  Text,
  useToast,
} from "@once-ui-system/core";
import { person, contact } from "@/resources";
import React, { useState } from "react";

export function ContactView() {
  const { addToast } = useToast();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, label: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      addToast({
        variant: "success",
        message: `${label} copié dans le presse-papiers`,
      });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      addToast({
        variant: "danger",
        message: "Impossible de copier le texte",
      });
    }
  };

  const contactItems = [
    {
      key: "email",
      label: "Adresse Email",
      value: person.email,
      displayValue: person.email,
      href: `mailto:${person.email}`,
      actionText: "Envoyer un email",
      icon: "email",
      description: "Pour toute opportunité de stage PFE 2027 ou échange professionnel",
      copyable: true,
    },
    {
      key: "phone",
      label: "Téléphone",
      value: "+212628503265",
      displayValue: "+212 6 28 50 32 65",
      href: "tel:+212628503265",
      actionText: "Appeler",
      icon: "phone",
      description: "Disponible pour des entretiens et échanges téléphoniques",
      copyable: true,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      value: "https://linkedin.com/in/younes-bakkali-terghi",
      displayValue: "linkedin.com/in/younes-bakkali-terghi",
      href: "https://linkedin.com/in/younes-bakkali-terghi",
      actionText: "Ouvrir le profil",
      icon: "linkedin",
      description: "Réseau professionnel et parcours",
      copyable: false,
    },
    {
      key: "github",
      label: "GitHub",
      value: "https://github.com/bakk04",
      displayValue: "github.com/bakk04",
      href: "https://github.com/bakk04",
      actionText: "Voir les dépôts",
      icon: "github",
      description: "Projets personnels, code source et contributions",
      copyable: false,
    },
    {
      key: "location",
      label: "Localisation",
      value: "Rabat - Salé, Maroc",
      displayValue: "Rabat - Salé, Maroc",
      href: undefined,
      actionText: undefined,
      icon: "location",
      description: "École : EMSI Rabat — Mobilité pour stage PFE",
      copyable: false,
    },
    {
      key: "cv",
      label: "Curriculum Vitae",
      value: "/CV_Younes_Bakkali_Terghi.pdf",
      displayValue: "CV_Younes_Bakkali_Terghi.pdf",
      href: "/CV_Younes_Bakkali_Terghi.pdf",
      actionText: "Télécharger le CV (PDF)",
      icon: "document",
      description: "Version complète à jour pour recruteurs",
      copyable: false,
    },
  ];

  return (
    <Column maxWidth="m" fillWidth gap="xl" paddingY="12" horizontal="center">
      <Column maxWidth="s" horizontal="center" align="center" gap="m">
        <RevealFx fillWidth horizontal="center" paddingTop="16">
          <Badge
            background="brand-alpha-weak"
            paddingX="12"
            paddingY="4"
            onBackground="neutral-strong"
            textVariant="label-default-s"
            arrow={false}
          >
            <Row gap="8" vertical="center" paddingY="2">
              <Icon name="check" size="s" onBackground="brand-medium" />
              <Text weight="strong">Disponible pour stage PFE 2027</Text>
            </Row>
          </Badge>
        </RevealFx>

        <RevealFx translateY="4" fillWidth horizontal="center">
          <Heading align="center" variant="display-strong-l">
            Contactez-moi
          </Heading>
        </RevealFx>

        <RevealFx translateY="8" delay={0.1} fillWidth horizontal="center">
          <Text
            wrap="balance"
            align="center"
            onBackground="neutral-weak"
            variant="heading-default-m"
          >
            Élève ingénieur en 5ème année à l'EMSI Rabat. N'hésitez pas à me joindre directement par email, téléphone ou sur mes réseaux.
          </Text>
        </RevealFx>

        <RevealFx translateY="12" delay={0.2} horizontal="center">
          <Row gap="12" vertical="center" paddingTop="8">
            <Avatar src={person.avatar} size="l" />
            <Column gap="2">
              <Text weight="strong" variant="heading-strong-s">
                {person.name}
              </Text>
              <Text onBackground="neutral-weak" variant="body-default-xs">
                {person.role}
              </Text>
            </Column>
          </Row>
        </RevealFx>
      </Column>

      <RevealFx translateY="16" delay={0.3} fillWidth>
        <Column fillWidth gap="m" paddingX="s">
          <Row fillWidth gap="m" s={{ direction: "column" }}>
            {contactItems.slice(0, 2).map((item) => (
              <Column
                key={item.key}
                flex={1}
                background="surface"
                border="neutral-alpha-weak"
                radius="l"
                padding="l"
                gap="m"
                style={{ backdropFilter: "blur(var(--static-space-2))" }}
              >
                <Row horizontal="between" vertical="center">
                  <Row gap="8" vertical="center">
                    <Row
                      background="brand-alpha-weak"
                      padding="8"
                      radius="m"
                      vertical="center"
                      horizontal="center"
                    >
                      <Icon name={item.icon} size="m" onBackground="brand-strong" />
                    </Row>
                    <Text variant="heading-strong-s">{item.label}</Text>
                  </Row>
                  {item.copyable && (
                    <IconButton
                      icon={copiedKey === item.key ? "check" : "copy"}
                      variant="secondary"
                      size="s"
                      tooltip="Copier"
                      onClick={() => handleCopy(item.value, item.label, item.key)}
                    />
                  )}
                </Row>
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {item.description}
                </Text>
                <Row fillWidth horizontal="between" vertical="center" paddingTop="4">
                  <Text variant="label-strong-m" onBackground="neutral-strong">
                    {item.displayValue}
                  </Text>
                </Row>
                {item.href && (
                  <Button
                    href={item.href}
                    variant="secondary"
                    size="s"
                    fillWidth
                    arrowIcon
                    prefixIcon={item.icon}
                  >
                    {item.actionText}
                  </Button>
                )}
              </Column>
            ))}
          </Row>

          <Row fillWidth gap="m" s={{ direction: "column" }}>
            {contactItems.slice(2, 4).map((item) => (
              <Column
                key={item.key}
                flex={1}
                background="surface"
                border="neutral-alpha-weak"
                radius="l"
                padding="l"
                gap="m"
                style={{ backdropFilter: "blur(var(--static-space-2))" }}
              >
                <Row horizontal="between" vertical="center">
                  <Row gap="8" vertical="center">
                    <Row
                      background="brand-alpha-weak"
                      padding="8"
                      radius="m"
                      vertical="center"
                      horizontal="center"
                    >
                      <Icon name={item.icon} size="m" onBackground="brand-strong" />
                    </Row>
                    <Text variant="heading-strong-s">{item.label}</Text>
                  </Row>
                </Row>
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {item.description}
                </Text>
                <Row fillWidth horizontal="between" vertical="center" paddingTop="4">
                  <Text variant="label-strong-m" onBackground="neutral-strong">
                    {item.displayValue}
                  </Text>
                </Row>
                {item.href && (
                  <Button
                    href={item.href}
                    variant="secondary"
                    size="s"
                    fillWidth
                    arrowIcon
                    prefixIcon={item.icon}
                  >
                    {item.actionText}
                  </Button>
                )}
              </Column>
            ))}
          </Row>

          <Row fillWidth gap="m" s={{ direction: "column" }}>
            {contactItems.slice(4, 6).map((item) => (
              <Column
                key={item.key}
                flex={1}
                background="surface"
                border="neutral-alpha-weak"
                radius="l"
                padding="l"
                gap="m"
                style={{ backdropFilter: "blur(var(--static-space-2))" }}
              >
                <Row horizontal="between" vertical="center">
                  <Row gap="8" vertical="center">
                    <Row
                      background="brand-alpha-weak"
                      padding="8"
                      radius="m"
                      vertical="center"
                      horizontal="center"
                    >
                      <Icon name={item.icon} size="m" onBackground="brand-strong" />
                    </Row>
                    <Text variant="heading-strong-s">{item.label}</Text>
                  </Row>
                </Row>
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {item.description}
                </Text>
                <Row fillWidth horizontal="between" vertical="center" paddingTop="4">
                  <Text variant="label-strong-m" onBackground="neutral-strong">
                    {item.displayValue}
                  </Text>
                </Row>
                {item.href ? (
                  <Button
                    href={item.href}
                    variant="primary"
                    size="s"
                    fillWidth
                    prefixIcon={item.icon}
                  >
                    {item.actionText}
                  </Button>
                ) : (
                  <Row
                    background="neutral-alpha-weak"
                    padding="8"
                    radius="m"
                    horizontal="center"
                    vertical="center"
                  >
                    <Text variant="body-default-xs" onBackground="neutral-weak">
                      Rabat - Salé & Mobilité Maroc
                    </Text>
                  </Row>
                )}
              </Column>
            ))}
          </Row>
        </Column>
      </RevealFx>
    </Column>
  );
}
