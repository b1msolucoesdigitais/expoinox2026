'use client'

import { Box, Container, Stack, Text, Heading, SimpleGrid, Icon, AspectRatio, Link } from "@chakra-ui/react"
import PageHeader from '@/components/PageHeader'
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import GenericForm, { FormField } from '@/components/GenericForm'

const CONTACT_FORM_FIELDS: FormField[] = [
  { name: 'name', label: 'Nome Completo', type: 'text', required: true },
  { name: 'email', label: 'E-mail', type: 'email', required: true },
  { name: 'phone', label: 'Telefone / WhatsApp', type: 'tel', required: true, placeholder: '(XX) XXXXX-XXXX' },
  { name: 'subject', label: 'Assunto', type: 'text', required: true },
  { name: 'message', label: 'Mensagem', type: 'textarea', required: true },
]

const CONTACTS = [
  { org: 'IMM', name: 'Pablo Matos', phone: '(31) 98671-6323', email: 'imm@expoinox.com.br' },
  { org: 'MaisVip', name: 'Bruno Freire', phone: '(31) 97258-0517', email: 'diretoria@expoinox.com.br' },
]

export default function ContatoPage() {
  return (
    <Box>
      <PageHeader 
        title="Contatos" 
        subtitle="Fale com a organização da Expoinox 2027." 
      />
      
      <Container maxW="container.xl" py={16}>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
          
          {CONTACTS.map((c) => (
            <Stack key={c.org} align="center" textAlign="center" p={8} bg="white" rounded="xl" boxShadow="lg">
              <Icon as={FaWhatsapp} w={10} h={10} color="green.500" />
              <Heading size="md" mt={4} color="brand.900">{c.org}</Heading>
              <Text color="gray.600">{c.name}</Text>
              <Link href={`https://wa.me/55${c.phone.replace(/\D/g, '')}`} isExternal fontWeight="bold" fontSize="lg" color="brand.500">
                {c.phone}
              </Link>
              <Link href={`mailto:${c.email}`} fontWeight="bold">
                <Icon as={FaEnvelope} mr={2} />{c.email}
              </Link>
            </Stack>
          ))}

          <Stack align="center" textAlign="center" p={8} bg="white" rounded="xl" boxShadow="lg">
            <Icon as={FaMapMarkerAlt} w={10} h={10} color="red.500" />
            <Heading size="md" mt={4} color="brand.900">Localização</Heading>
            <Text color="gray.600">Praça 1º de Maio</Text>
            <Text fontWeight="bold" fontSize="lg">Timóteo - MG</Text>
          </Stack>

        </SimpleGrid>

        {/* Form Section */}
        <Box maxW="3xl" mx="auto" w="full" mt={16}>
          <Heading size="lg" mb={6} textAlign="center" color="brand.900">Envie uma mensagem</Heading>
          <Box p={8} bg="white" rounded="xl" boxShadow="lg" border="1px solid" borderColor="gray.200">
            <GenericForm fields={CONTACT_FORM_FIELDS} formId="contato" submitLabel="Enviar Mensagem" />
          </Box>
        </Box>

        {/* Mapa da Praça 1º de Maio */}
        <Box mt={16}>
          <Heading size="lg" mb={4} color="brand.900" textAlign={{ base: "center", md: "left" }}>
            Mapa da Praça 1º de Maio
          </Heading>
          <Text mb={6} color="gray.600" textAlign={{ base: "center", md: "left" }}>
            PRAÇA 1º DE MAIO · TIMÓTEO – MG
          </Text>
          <AspectRatio ratio={16 / 9} borderRadius="xl" overflow="hidden" boxShadow="lg">
            <iframe
              src="https://www.google.com/maps?q=Pra%C3%A7a%201%C2%BA%20de%20Maio%2C%20Tim%C3%B3teo%20-%20MG&output=embed"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </AspectRatio>
        </Box>
      </Container>
    </Box>
  )
}
