'use client'

import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Stack,
  Text,
  SimpleGrid,
  AspectRatio,
  Image,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  Icon,
  Badge,
  Divider,
  HStack,
  VStack,
} from '@chakra-ui/react'
import NextLink from 'next/link'
import { FaPlay } from 'react-icons/fa'
import NewsSection from '@/components/NewsSection'

export default function Home() {
  // State for map modal
  const { isOpen: isMapOpen, onOpen: onMapOpen, onClose: onMapClose } = useDisclosure()

  // State for video modal
  const { isOpen: isVideoOpen, onOpen: onVideoOpen, onClose: onVideoClose } = useDisclosure()

  return (
    <Box>
      {/* Hero Section */}
      <Box
        bg="brand.900"
        color="white"
        py={{ base: 12, md: 20 }}
        position="relative"
        overflow="hidden"
        minH="440px"
        display="flex"
        alignItems="center"
      >
        {/* Background Video */}
        <Box
          as="video"
          autoPlay
          loop
          muted
          playsInline
          position="absolute"
          top={0}
          left={0}
          width="100%"
          height="100%"
          objectFit="cover"
          zIndex={0}
          opacity={0.4}
        >
          <source src="/video/expoinox2026.mp4" type="video/mp4" />
        </Box>

        {/* Overlay Gradient */}
        <Box
          position="absolute"
          top={0}
          left={0}
          right={0}
          bottom={0}
          bgGradient="linear(to-r, brand.900, transparent)"
          zIndex={1}
          opacity={0.8}
        />

        <Container maxW="container.xl" position="relative" zIndex={2}>
          <Stack direction={{ base: 'column', md: 'row' }} align="center" justify="flex-start" spacing={{ base: 8, md: 12 }}>
            {/* Left Content */}
            <Stack spacing={8} align="flex-start" textAlign="left" maxW="3xl">
              <Heading
                as="h1"
                fontSize={{ base: '3xl', md: '4xl', lg: '5xl' }}
                fontWeight="bold"
                letterSpacing="tight"
                lineHeight={{ base: 1.05, md: 1 }}
                textTransform="uppercase"
                color="white"
              >
                UMA GRANDE FEIRA DE <br />
                NEGÓCIOS NO VALE DO AÇO <br />
                <Text as="span" color="brand.yellow400">
                  GERAÇÃO DE OPORTUNIDADES VOCÊ ENCONTRA AQUI
                </Text>
              </Heading>
              <Text fontSize="xl" color="gray.100">
                Conectando Indústria, Comércio e Serviços em um evento único.
                Oportunidades reais de networking e crescimento para sua empresa.
              </Text>

            </Stack>

            {/* Right Content - Play Button */}
            <Box
              as="button"
              onClick={onVideoOpen}
              position="relative"
              display="flex"
              alignItems="center"
              justifyContent="center"
              w="100px"
              h="100px"
              rounded="full"
              bg="whiteAlpha.200"
              border="2px solid white"
              transition="all 0.3s"
              _hover={{ bg: 'whiteAlpha.400', transform: 'scale(1.1)' }}
              ml="var(--chakra-space-60)"
            >
              <Icon as={FaPlay} w={8} h={8} ml={1} color="white" />
              {/* Pulse Effect */}
              <Box
                position="absolute"
                top={0}
                left={0}
                w="full"
                h="full"
                rounded="full"
                border="2px solid white"
                opacity={0}
                animation="pulse 2s infinite"
                sx={{
                  '@keyframes pulse': {
                    '0%': { transform: 'scale(1)', opacity: 0.6 },
                    '100%': { transform: 'scale(1.5)', opacity: 0 },
                  }
                }}
              />
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* Seção de ingressos */}
      <Box bg="brand.900" color="white" py={6}>
        <Container maxW="container.xl">
          <Flex
            direction={{ base: 'column', md: 'row' }}
            align="center"
            justify="center"
            gap={4}
          >
            <Stack spacing={1} align={{ base: 'center', md: 'flex-start' }} textAlign={{ base: 'center', md: 'left' }}>
              <Heading size="md">
                <Text as="span" color="brand.yellow400" fontWeight="bold">
                  04 a 06 de Junho de 2026
                </Text>
              </Heading>
              <Text fontSize="sm">
                Garanta agora mesmo o seu ingresso de forma antecipada.
              </Text>
            </Stack>
            <Button
              size="lg"
              colorScheme="yellow"
              px={10}
              onClick={() =>
                window.open(
                  'https://checkout.maisvip.com.br/expoinox-2026',
                  '_blank'
                )
              }
            >
              COMPRAR INGRESSOS
            </Button>
          </Flex>
        </Container>
      </Box>

      {/* Sobre a Feira / Destaque Institucional */}
      <AboutSection />


      {/* News Section */}
      <NewsSection />

      {/* Programação Section */}
      <ProgramacaoSection />

      {/* Media Section: Video & Map */}
      <Box py={20}>
        <Container maxW="container.xl">
          <Stack spacing={20}>
            {/* Video */}
            <Stack spacing={8} align="center" textAlign="center">
              <Heading size="xl" color="brand.900">
                O INOX ESTÁ EM TUDO
              </Heading>
              <Box w="full" maxW="4xl" bg="gray.900" rounded="xl" overflow="hidden" boxShadow="xl">
                <AspectRatio ratio={16 / 9}>
                  <video
                    controls
                    poster="/video/inoxemtudo.jpeg"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  >
                    <source src="/video/inox.mp4" type="video/mp4" />
                    Seu navegador não suporta a tag de vídeo.
                  </video>
                </AspectRatio>
              </Box>
            </Stack>

            {/* Map */}
            <Stack spacing={8} align="center" textAlign="center">
              <Heading size="xl" color="brand.900">
                MAPA DO EVENTO
              </Heading>
              <Text fontSize="lg" color="gray.600">
                Praça 1º de Maio - Timóteo / MG
              </Text>
              <Box
                w="full"
                maxW="4xl"
                bg="gray.200"
                rounded="xl"
                position="relative"
                overflow="hidden"
                boxShadow="lg"
                cursor="pointer"
                onClick={onMapOpen}
                _hover={{ opacity: 0.9 }}
                transition="0.2s"
              >
                <Image
                  src="/mapa.png"
                  alt="Mapa do Evento Expo Inox 2026"
                  w="full"
                  h="auto"
                  objectFit="contain"
                />
                <Button
                  position="absolute"
                  bottom={8}
                  left="50%"
                  transform="translateX(-50%)"
                  colorScheme="brand"
                  onClick={(e) => {
                    e.stopPropagation()
                    onMapOpen()
                  }}
                  boxShadow="lg"
                >
                  Ver mapa em tela cheia
                </Button>
              </Box>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Map Modal */}
      <Modal isOpen={isMapOpen} onClose={onMapClose} size="6xl" isCentered>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none">
          <ModalCloseButton color="white" size="lg" zIndex={10} />
          <ModalBody p={0} display="flex" justifyContent="center" alignItems="center">
            <Image
              src="/mapa.png"
              alt="Mapa do Evento Expo Inox 2026"
              maxH="90vh"
              objectFit="contain"
              rounded="md"
            />
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Hero Video Modal */}
      <Modal isOpen={isVideoOpen} onClose={onVideoClose} size="6xl" isCentered>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none">
          <ModalCloseButton color="white" size="lg" zIndex={10} top="-40px" />
          <ModalBody p={0}>
            <AspectRatio ratio={16 / 9}>
              <video
                controls
                autoPlay
                style={{ width: '100%', height: '100%', borderRadius: '8px' }}
              >
                <source src="/video/expoinox2026.mp4" type="video/mp4" />
                Seu navegador não suporta a tag de vídeo.
              </video>
            </AspectRatio>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  )
}

interface FeatureCardProps {
  title: string
  text: string
  iconSrc: string
  href: string
  cta: string
}

function FeatureCard({ title, text, iconSrc, href, cta }: FeatureCardProps) {
  return (
    <Stack
      bg="white"
      p={8}
      rounded="lg"
      boxShadow="lg"
      spacing={4}
      borderTop="4px solid"
      borderColor="brand.500"
      _hover={{ transform: 'translateY(-5px)', transition: '0.3s' }}
    >
      <Flex
        w={16}
        h={16}
        align="center"
        justify="center"
        rounded="full"
        bg="brand.50"
        p={2}
      >
        <Image src={iconSrc} alt={title} w="full" h="full" objectFit="contain" />
      </Flex>
      <Heading size="md" color="brand.900">
        {title}
      </Heading>
      <Text color="gray.600">{text}</Text>
      <Button
        as={NextLink}
        href={href}
        variant="link"
        color="brand.600"
        fontWeight="bold"
        alignSelf="start"
      >
        {cta} →
      </Button>
    </Stack>
  )
}

function AboutSection() {
  return (
    <Box bg="white" py={20}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={16} alignItems="center">
          <Stack spacing={6}>
            <Box>
              <Heading size="2xl" color="brand.900" mb={2}>
                Expoinox – 8ª edição
              </Heading>
              <Box w="80px" h="4px" bg="brand.500" mb={6} />
            </Box>
            <Text fontSize="lg" color="gray.700">
              A EXPOINOX nasceu com a missão de impulsionar o desenvolvimento de Timóteo
              e de todo o Vale do Aço. Ao longo de quase uma década, a feira se consolidou
              como um evento estratégico de negócios, capaz de movimentar intensamente a
              economia local e regional.
            </Text>
            <Text fontSize="lg" color="gray.700">
              Cada edição reúne indústria, comércio e serviços em um ambiente planejado
              para gerar visibilidade, relacionamento e resultados concretos para as
              empresas participantes.
            </Text>
            <Stack direction={{ base: 'column', md: 'row' }} spacing={6} pt={4} align="center">
              <Button
                as={NextLink}
                href="/expoinox-2026"
                colorScheme="brand"
                size="lg"
              >
                Mais sobre a feira
              </Button>
              <Stack spacing={0} fontSize="sm" color="gray.700" textAlign={{ base: 'center', md: 'left' }}>
                <Text fontWeight="bold">FALE COM A ORGANIZAÇÃO</Text>
                <Text fontWeight="bold">
                  <NextLink href="https://wa.me/5531997658318" target="_blank">
                    +55 31 99765-8318
                  </NextLink>
                </Text>
              </Stack>
            </Stack>
          </Stack>

          <Box>
            <Image
              src="/expoimg.png"
              alt="Imagem institucional da Expo Inox 2026"
              w="full"
              h="auto"
              objectFit="contain"
            />
          </Box>
        </SimpleGrid>
      </Container>
    </Box>
  )
}

// ─── Programação ────────────────────────────────────────────────────────────

const SCHEDULE = [
  {
    day: '04',
    weekday: 'Quinta-feira',
    date: '04 de Junho',
    events: [
      { time: '18h00', label: 'Abertura ao Público', type: 'abertura', desc: 'Portões abertos – início oficial da Expo Inox 2026.' },
      { time: '18h00 – 23h00', label: 'Exibição dos Estandes', type: 'exposicao', desc: 'Pavilhões de Indústria, Comércio e Serviços abertos ao público.' },
      { time: '23h00', label: 'Show de Abertura', type: 'show', desc: 'Banda a confirmar – aquece o palco principal.' },
      { time: '00h00', label: 'Show Principal · Israel Salazar', type: 'showprincipal', desc: 'A grande atração da noite de quinta-feira.' },
      { time: '01h30', label: 'Encerramento', type: 'encerramento', desc: 'Encerramento das atividades do primeiro dia.' },
    ],
  },
  {
    day: '05',
    weekday: 'Sexta-feira',
    date: '05 de Junho',
    events: [
      { time: '18h00', label: 'Abertura ao Público', type: 'abertura', desc: 'Portões abertos para o segundo dia de evento.' },
      { time: '18h00 – 23h00', label: 'Exibição dos Estandes', type: 'exposicao', desc: 'Pavilhões de Indústria, Comércio e Serviços abertos ao público.' },
      { time: '23h00', label: 'Show de Abertura', type: 'show', desc: 'Banda a confirmar – aquece o palco principal.' },
      { time: '01h00', label: 'Show Principal · Dino Fonseca', type: 'showprincipal', desc: 'A grande atração da noite de sexta-feira.' },
      { time: '03h00', label: 'Encerramento', type: 'encerramento', desc: 'Encerramento das atividades do segundo dia.' },
    ],
  },
  {
    day: '06',
    weekday: 'Sábado',
    date: '06 de Junho',
    events: [
      { time: '18h00', label: 'Abertura ao Público', type: 'abertura', desc: 'Portões abertos para o grande dia final.' },
      { time: '18h00 – 23h00', label: 'Exibição dos Estandes', type: 'exposicao', desc: 'Pavilhões de Indústria, Comércio e Serviços abertos ao público.' },
      { time: '23h00', label: 'Show de Abertura', type: 'show', desc: 'Banda a confirmar – aquece o palco principal.' },
      { time: '01h00', label: 'Show Principal · Alexandre Pires', type: 'showprincipal', desc: 'A grande atração da noite de encerramento.' },
      { time: '04h00', label: 'Encerramento Oficial', type: 'encerramento', desc: 'Encerramento da 8ª edição da Expo Inox.' },
    ],
  },
]

const TYPE_CONFIG: Record<string, { color: string; label: string }> = {
  abertura:      { color: 'yellow', label: 'Abertura' },
  exposicao:     { color: 'purple', label: 'Exposição' },
  palestra:      { color: 'blue',   label: 'Palestra' },
  negocios:      { color: 'green',  label: 'Negócios' },
  show:          { color: 'pink',   label: 'Show' },
  showprincipal: { color: 'orange', label: '⭐ Show Principal' },
  curso:         { color: 'cyan',   label: 'Mini Curso' },
  encerramento:  { color: 'gray',   label: 'Encerramento' },
}

function ProgramacaoSection() {
  return (
    <Box
      id="programacao"
      py={20}
      bgGradient="linear(to-br, brand.900, #1a0a3d)"
      color="white"
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute" top="-80px" right="-80px"
        w="400px" h="400px" rounded="full"
        bg="whiteAlpha.50" pointerEvents="none"
      />
      <Box
        position="absolute" bottom="-60px" left="-60px"
        w="300px" h="300px" rounded="full"
        bg="whiteAlpha.50" pointerEvents="none"
      />

      <Container maxW="container.xl" position="relative" zIndex={1}>
        <VStack spacing={3} mb={14} textAlign="center">
          <Badge colorScheme="yellow" fontSize="xs" px={3} py={1} rounded="full" letterSpacing="widest">
            04 · 05 · 06 DE JUNHO DE 2026
          </Badge>
          <Heading size="2xl" fontWeight="extrabold" letterSpacing="tight">
            PROGRAMAÇÃO OFICIAL
          </Heading>
          <Box w="60px" h="3px" bg="brand.yellow400" rounded="full" />
          <Text fontSize="md" color="whiteAlpha.700" maxW="lg">
            Confira a grade completa de atividades, palestras, shows e exposições ao longo dos três dias de evento.
          </Text>
        </VStack>

        <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={8}>
          {SCHEDULE.map((day, di) => (
            <Box
              key={day.day}
              bg="whiteAlpha.100"
              backdropFilter="blur(12px)"
              rounded="2xl"
              overflow="hidden"
              border="1px solid"
              borderColor="whiteAlpha.200"
              _hover={{ borderColor: 'brand.yellow400', transform: 'translateY(-4px)' }}
              transition="all 0.3s"
            >
              <Box
                bgGradient={
                  di === 0
                    ? 'linear(to-r, brand.yellow400, yellow.300)'
                    : di === 1
                    ? 'linear(to-r, brand.500, purple.500)'
                    : 'linear(to-r, purple.700, brand.900)'
                }
                px={6}
                py={5}
              >
                <HStack justify="space-between" align="flex-end">
                  <Box>
                    <Text
                      fontSize="xs"
                      fontWeight="bold"
                      textTransform="uppercase"
                      letterSpacing="widest"
                      color={di === 0 ? 'brand.900' : 'whiteAlpha.800'}
                    >
                      {day.weekday}
                    </Text>
                    <Heading
                      size="3xl"
                      fontWeight="black"
                      color={di === 0 ? 'brand.900' : 'white'}
                      lineHeight={1}
                    >
                      {day.day}
                    </Heading>
                    <Text fontSize="sm" color={di === 0 ? 'brand.900' : 'whiteAlpha.800'}>
                      {day.date}
                    </Text>
                  </Box>
                  <Text fontSize="5xl" opacity={0.2} fontWeight="black" color={di === 0 ? 'brand.900' : 'white'}>
                    {['01', '02', '03'][di]}
                  </Text>
                </HStack>
              </Box>

              <Stack spacing={0} px={5} py={5}>
                {day.events.map((ev, ei) => (
                  <Box key={ei}>
                    <HStack spacing={4} py={3} align="flex-start">
                      <Box minW="44px">
                        <Text fontSize="xs" fontWeight="bold" color="brand.yellow400" letterSpacing="wide">
                          {ev.time}
                        </Text>
                      </Box>
                      <VStack spacing={0} align="center" minW="14px">
                        <Box w="10px" h="10px" rounded="full" bg="brand.yellow400" mt="3px" flexShrink={0} />
                        {ei < day.events.length - 1 && (
                          <Box w="2px" bg="whiteAlpha.200" flex={1} minH="28px" />
                        )}
                      </VStack>
                      <Box flex={1}>
                        <Badge
                          colorScheme={TYPE_CONFIG[ev.type].color}
                          fontSize="9px"
                          px={2}
                          py={0.5}
                          rounded="full"
                          textTransform="uppercase"
                          letterSpacing="wide"
                          mb={1}
                        >
                          {TYPE_CONFIG[ev.type].label}
                        </Badge>
                        <Text fontSize="sm" fontWeight="bold" color="white" lineHeight="short">
                          {ev.label}
                        </Text>
                        <Text fontSize="xs" color="whiteAlpha.600" mt={0.5}>
                          {ev.desc}
                        </Text>
                      </Box>
                    </HStack>
                    {ei < day.events.length - 1 && <Divider borderColor="whiteAlpha.100" />}
                  </Box>
                ))}
              </Stack>
            </Box>
          ))}
        </SimpleGrid>

        <Flex justify="center" mt={12}>
          <Button
            as={NextLink}
            href="/compre-seu-ingresso"
            colorScheme="yellow"
            size="lg"
            px={12}
            fontWeight="bold"
          >
            COMPRAR INGRESSOS
          </Button>
        </Flex>
      </Container>
    </Box>
  )
}
