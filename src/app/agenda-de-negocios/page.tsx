'use client'

import { Box, Container, Stack, Text, Heading } from '@chakra-ui/react'
import PageHeader from '@/components/PageHeader'
import GenericForm, { FormField } from '@/components/GenericForm'

const FORM_FIELDS: FormField[] = [
  { name: 'name', label: 'Nome Completo', type: 'text', required: true },
  { name: 'email', label: 'E-mail Corporativo', type: 'email', required: true },
  { name: 'phone', label: 'Telefone / WhatsApp', type: 'tel', required: true },
  { name: 'company', label: 'Empresa', type: 'text', required: true },
  { name: 'role', label: 'Cargo', type: 'text', required: true },
]

export default function AgendaDeNegociosPage() {
  return (
    <Box>
      <PageHeader
        title="Agenda de Negócios"
        subtitle="Oportunidades exclusivas para conectar sua empresa a grandes compradores."
      />

      <Container maxW="container.xl" py={16}>
        <Stack spacing={12} direction={{ base: 'column', lg: 'row' }}>
          <Box flex="1">
            <Heading size="lg" mb={6} color="brand.900">Como funciona?</Heading>
            <Stack spacing={4} fontSize="lg" color="gray.700">
              <Text>
                A agenda de negócios desta edição está sendo planejada e será organizada pela
                produção do evento, em parceria com a Secretaria de Desenvolvimento Econômico
                de Timóteo. O principal objetivo dos organizadores é criar novas oportunidades
                para o fortalecimento do setor metalmecânico, promovendo conexões estratégicas
                entre as empresas.
              </Text>
              <Text>
                Durante a programação, as empresas previamente cadastradas terão a oportunidade
                de dialogar diretamente com representantes de grandes empresas âncoras presentes
                no evento, favorecendo a geração de parcerias, a abertura de novos mercados e o
                desenvolvimento de negócios.
              </Text>
              <Text>
                As empresas âncoras serão divulgadas ainda no mês de março. Mas não perca
                tempo: se você ainda não é um expositor, faça a sua inscrição pelo link. As
                vagas para a agenda são limitadas, pois iremos criar uma estrutura e existe um
                número permitido de participantes.
              </Text>
              <Text fontWeight="bold">
                Expositores desta edição não precisam fazer o cadastro para participarem da
                agenda de negócios nem das demais atividades da feira.
              </Text>
            </Stack>
          </Box>

          <Box flex="1" bg="white" p={8} rounded="xl" boxShadow="lg" border="1px solid" borderColor="gray.200">
            <Heading size="md" mb={6}>Cadastre sua Empresa</Heading>
            <GenericForm fields={FORM_FIELDS} formId="agenda-de-negocios" submitLabel="Quero Participar" />
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
