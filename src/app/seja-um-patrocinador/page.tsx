'use client'

import { Box, Container, Stack, Text, Heading } from '@chakra-ui/react'
import PageHeader from '@/components/PageHeader'
import GenericForm, { FormField } from '@/components/GenericForm'

const FORM_FIELDS: FormField[] = [
  { name: 'name', label: 'Nome do Contato', type: 'text', required: true },
  { name: 'email', label: 'E-mail Corporativo', type: 'email', required: true },
  { name: 'phone', label: 'Telefone', type: 'tel', required: true },
  { name: 'company', label: 'Empresa', type: 'text', required: true },
  { name: 'role', label: 'Cargo', type: 'text', required: true },
  { name: 'message', label: 'Mensagem (Opcional)', type: 'textarea' },
]

export default function SejaUmPatrocinadorPage() {
  return (
    <Box>
      <PageHeader
        title="Seja um Patrocinador"
        subtitle="Associe sua marca a um dos grandes eventos de negócios do Vale do Aço."
      />

      <Container maxW="container.xl" py={16}>
        <Stack spacing={12} direction={{ base: 'column', lg: 'row' }}>
          <Box flex="1">
            <Heading size="lg" mb={6} color="brand.900">Por que patrocinar a Expo Inox?</Heading>
            <Stack spacing={4} fontSize="lg" color="gray.700">
              <Text>
                Associar sua marca à Expo Inox é investir em visibilidade, posicionamento
                estratégico e relacionamento com um público diversificado, qualificado e
                formador de opinião.
              </Text>
              <Text>
                É uma oportunidade de fortalecer a presença da sua empresa no Vale do Aço,
                ampliar conexões comerciais, aproximar-se de potenciais clientes e associar
                sua marca a um dos grandes eventos de negócios, desenvolvimento e
                entretenimento da região.
              </Text>
              <Text fontWeight="bold">
                Temos diferentes cotas de patrocínio, desenvolvidas para atender aos
                objetivos de comunicação, marketing e posicionamento da sua empresa.
              </Text>
              <Text>Faça parte de um evento que conecta marcas, pessoas e oportunidades.</Text>
              <Text fontWeight="bold" color="brand.600">
                Entre em contato e solicite o Mídia Kit completo.
              </Text>
              <Text fontSize="sm" color="gray.500" mt={4}>
                E-mail:{' '}
                <Text as="a" href="mailto:diretoria@expoinox.com.br" fontWeight="bold" color="brand.900">
                  diretoria@expoinox.com.br
                </Text>
              </Text>
            </Stack>
          </Box>

          <Box flex="1" bg="white" p={8} rounded="xl" boxShadow="lg" border="1px solid" borderColor="gray.200">
            <Heading size="md" mb={6}>Solicite uma Proposta</Heading>
            <GenericForm fields={FORM_FIELDS} formId="patrocinador" submitLabel="Quero ser Patrocinador" />
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
