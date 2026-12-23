'use client'

import { Box, Container, Stack, Text, Heading, SimpleGrid, Link, Badge } from '@chakra-ui/react'
import PageHeader from '@/components/PageHeader'
import GenericForm, { FormField } from '@/components/GenericForm'

const FORM_FIELDS: FormField[] = [
  { name: 'name', label: 'Nome Completo', type: 'text', required: true },
  { name: 'email', label: 'E-mail', type: 'email', required: true },
  { name: 'phone', label: 'Telefone / WhatsApp', type: 'tel', required: true },
  { name: 'vehicle', label: 'Veículo de Comunicação', type: 'text', required: true },
  { name: 'role', label: 'Cargo / Função', type: 'text', required: true },
]

interface Item {
  tag: string
  title: string
  href: string
}

const REPORTAGENS: Item[] = [
  { tag: '2026 · Diário do Aço', title: 'Administração de Timóteo expõe serviços na Expoinox 2026', href: 'https://www.diariodoaco.com.br/noticia/0134330-administracao-de-timoteo-expoe-servicos-na-expoinox-2026' },
  { tag: '2026 · Vox 97', title: 'Primeiro dia da Expo Inox reúne empresários, autoridades e grandes atrações em Timóteo', href: 'https://vox97.com.br/noticia/25331/primeiro-dia-da-expo-inox-reune-empresarios-autoridades-e-grandes-atracoes-em-timoteo' },
  { tag: '2026 · Só Aqui Notícias', title: 'Entrevista com Bruno MaisVip, organizador da Expo Inox (Facebook)', href: 'https://www.facebook.com/soaquinoticiasmg/videos/em-entrevista-ao-portal-s%C3%B3-aqui-not%C3%ADcias-bruno-mais-vip-organizador-da-expo-inox/1365747022063585/' },
  { tag: '2026 · Só Aqui Notícias', title: 'Entrevista com Bruno MaisVip, organizador da Expo Inox (Instagram)', href: 'https://www.instagram.com/share/GrXCvVfrH' },
  { tag: '2024 · Plox', title: 'Expo Inox impulsiona economia local e atrai famílias para Timóteo', href: 'https://plox.com.br/noticia/14/06/2024/expo-inox-impulsiona-economia-local-e-atrai-familias-para-timoteo' },
  { tag: '2023 · Plox', title: 'Acompanhe ao vivo o primeiro dia de Expoinox 2023 em Timóteo', href: 'https://plox.com.br/noticia/01/06/2023/acompanhe-ao-vivo-o-primeiro-dia-de-expoinox-2023-em-timoteo' },
  { tag: '2023 · G1 / Globo', title: '5ª edição da Expoinox começa nesta quinta-feira (1º) em Timóteo', href: 'https://g1.globo.com/mg/vales-mg/noticia/2023/05/31/5a-edicao-da-expoinox-comeca-nesta-quinta-feira-1-em-timoteo.ghtml' },
  { tag: '2019 · G1 / Globo', title: 'Terceira edição da Expo Inox começa nesta quarta-feira (5) em Timóteo', href: 'https://g1.globo.com/mg/vales-mg/noticia/2019/06/04/terceira-edicao-da-expo-inox-comeca-nesta-quarta-feira-5-em-timoteo.ghtml' },
  { tag: '2017 · Inter TV / Globo', title: 'Começa em Timóteo a Expo Inox', href: 'https://g1.globo.com/mg/vales-mg/videos-mg-inter-tv-2-edicao/video/comeca-em-timoteo-a-expo-inox-6164967.ghtml' },
  { tag: '2017 · Diário do Aço', title: 'Novos projetos e negócios consolidam Timóteo como capital do inox', href: 'https://www.diariodoaco.com.br/noticia/0053462-novos-projetos-e-negocios-consolidam-timoteo-como-capital-do-inox' },
]

const VIDEOS: Item[] = [
  { tag: 'Instagram', title: 'Capitão Vitor na Expoinox 2026', href: 'https://www.instagram.com/reels/DZNt6jGRSPg/' },
  { tag: 'Instagram', title: 'Arquiteto Joel Lima', href: 'https://www.instagram.com/share/F0opw2bJK' },
  { tag: 'Facebook', title: 'O show do Alexandre Pires foi ou não foi um dos melhores?', href: 'https://www.facebook.com/expoinoxbrasil/videos/a-pergunta-%C3%A9-simples-o-show-do-alexandre-pires-foi-ou-n%C3%A3o-foi-um-dos-melhores-qu/1991063018182885/' },
  { tag: 'YouTube', title: 'Expoinox em vídeo', href: 'https://www.youtube.com/shorts/I9BIbeje0TQ' },
  ...[
    'https://www.instagram.com/reels/DZNyHpii_dU/',
    'https://www.instagram.com/share/Ie4XXOLo0',
    'https://www.instagram.com/reels/DAlacFeR0Ci/',
    'https://www.instagram.com/reels/DY4olhLxkZy/',
    'https://www.instagram.com/share/IYDe72o74',
    'https://www.instagram.com/reels/DJ9b7jVxD27/',
    'https://www.instagram.com/reels/DZFdNR-ROPj/',
  ].map((href) => ({ tag: 'Instagram', title: 'Reportagem com clientes da feira', href })),
]

function LinkGrid({ items }: { items: Item[] }) {
  return (
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          isExternal
          p={4}
          bg="white"
          border="1px solid"
          borderColor="gray.200"
          rounded="md"
          _hover={{ bg: 'gray.50', textDecoration: 'none', borderColor: 'brand.500' }}
        >
          <Badge colorScheme="purple" mb={2}>{item.tag}</Badge>
          <Text fontWeight="bold" fontSize="lg" color="brand.600">{item.title} →</Text>
        </Link>
      ))}
    </SimpleGrid>
  )
}

export default function ImprensaPage() {
  return (
    <Box>
      <PageHeader
        title="Expoinox na Imprensa"
        subtitle="Reportagens de TV, portais e redes sociais sobre a feira ao longo dos anos."
      />

      <Container maxW="container.xl" py={16}>
        <Stack spacing={16}>
          <Box>
            <Heading size="lg" mb={6} color="brand.900">Reportagens de TV e portais</Heading>
            <LinkGrid items={REPORTAGENS} />
          </Box>

          <Box>
            <Heading size="lg" mb={6} color="brand.900">Vídeos e depoimentos</Heading>
            <LinkGrid items={VIDEOS} />
          </Box>

          <Box maxW="3xl" mx="auto" w="full">
            <Heading size="lg" mb={6} textAlign="center" color="brand.900">Credenciamento de Imprensa</Heading>
            <Box p={8} bg="white" rounded="xl" boxShadow="lg" border="1px solid" borderColor="gray.200">
              <GenericForm fields={FORM_FIELDS} formId="imprensa" submitLabel="Solicitar Credenciamento" />
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
