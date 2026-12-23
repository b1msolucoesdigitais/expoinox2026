'use client'

import { Box, Container, SimpleGrid, Heading, Text, Button, Stack } from '@chakra-ui/react'
import PageHeader from '@/components/PageHeader'
import { FaApple, FaGooglePlay } from 'react-icons/fa'

const STEPS = [
  ['Baixe o app Clube MaisVip', 'Disponível na App Store (iPhone) e no Google Play (Android).'],
  ['Faça seu cadastro', 'Crie sua conta agora mesmo com seus dados. Leva menos de um minuto.'],
  ['Ative as notificações', 'Assim você é avisado no momento em que os ingressos da Expoinox 2027 forem liberados.'],
  ['Retire seu ingresso na hora', 'Com o cadastro pronto, é só escolher o dia e garantir o seu ingresso gratuito pelo app.'],
]

const BENEFITS = [
  ['Entrada gratuita nos três dias', 'O acesso à feira é gratuito de 19 a 21 de agosto, mediante retirada antecipada do ingresso pelo app.'],
  ['Seja um dos primeiros', 'Os ingressos são limitados e podem esgotar. Quem já tem cadastro retira na hora em que forem liberados.'],
  ['Feira e shows no mesmo lugar', 'Feira das 18h às 23h e, em seguida, shows nacionais em todos os dias da programação.'],
]

const APP_STORE = 'https://apps.apple.com/br/app/maisvip/id1516327447'
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=br.inf.telecom.maisvip'

export default function IngressosPage() {
  return (
    <Box>
      <PageHeader
        title="Retire seu Ingresso Gratuito"
        subtitle="Entrada gratuita nos três dias, com retirada antecipada pelo app Clube MaisVip."
      />

      <Container maxW="container.xl" py={16}>
        <Stack spacing={16}>
          <Box textAlign="center">
            <Heading size="lg" mb={4} color="brand.900">Saia na frente: baixe o app já agora</Heading>
            <Text fontSize="lg" color="gray.600" maxW="3xl" mx="auto">
              Os ingressos ainda não foram liberados. Deixe o app instalado e o cadastro pronto
              para retirar o seu na hora em que soltarmos. São limitados e podem esgotar.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8}>
            {STEPS.map(([title, text], i) => (
              <Box key={title} bg="white" rounded="lg" p={6} boxShadow="lg" borderTop="4px solid" borderColor="brand.500">
                <Heading size="2xl" color="brand.yellow400" mb={2}>{i + 1}</Heading>
                <Heading size="md" mb={2} color="brand.900">{title}</Heading>
                <Text color="gray.600">{text}</Text>
              </Box>
            ))}
          </SimpleGrid>

          <Stack direction={{ base: 'column', sm: 'row' }} spacing={4} justify="center">
            <Button as="a" href={APP_STORE} target="_blank" rel="noopener" size="lg" colorScheme="brand" leftIcon={<FaApple />}>
              App Store
            </Button>
            <Button as="a" href={GOOGLE_PLAY} target="_blank" rel="noopener" size="lg" colorScheme="brand" leftIcon={<FaGooglePlay />}>
              Google Play
            </Button>
          </Stack>

          <Box bg="brand.900" color="white" rounded="2xl" p={{ base: 8, md: 12 }}>
            <Heading size="lg" mb={8} textAlign="center" color="white">
              Clube <Text as="span" color="brand.yellow400">MaisVip</Text>: vantagens para quem se cadastra
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
              {BENEFITS.map(([title, text]) => (
                <Box key={title}>
                  <Heading size="md" mb={2} color="brand.yellow400">{title}</Heading>
                  <Text>{text}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
