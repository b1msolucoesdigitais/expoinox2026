'use client'

import { Box, Container, Text, Image, Stack, Flex } from '@chakra-ui/react'

const LOGOS = [
    { src: '/logos/aperam.png', alt: 'Aperam' },
    { src: '/logos/vale.png', alt: 'Vale' },
    { src: '/logos/copasa.png', alt: 'Copasa' },
    { src: '/logos/unimedvaledoaco.png', alt: 'Unimed' },
    { src: '/logos/anhanguera.png', alt: 'Anhanguera' },
    { src: '/logos/paladar.png', alt: 'Paladar' },
    { src: '/logos/prefeituratimoteo.png', alt: 'Prefeitura de Timóteo' },
    { src: '/logos/ace.png', alt: 'ACE/CDL' },
    { src: '/logos/unimidia.png', alt: 'Unimídia' },
    { src: '/logos/vox97.png', alt: 'Vox 97' },
    { src: '/logos/amstel.png', alt: 'Amstel' },
    { src: '/logos/claro.png', alt: 'Claro' },
    { src: '/logos/fiemg.jpeg', alt: 'FIEMG' },
    { src: '/logos/sindimiva.jpeg', alt: 'Sindimiva' },
    { src: '/logos/cenibra.png', alt: 'Cenibra' },
    { src: '/logos/mileniuminox.png', alt: 'Milenium Inox' },
    { src: '/logos/duvale.png', alt: 'Duvale Supermercados' },
    { src: '/logos/sicoobcopesita.png', alt: 'Sicoob Copesita' },
    { src: '/logos/sicredi.png', alt: 'Sicredi' },
    { src: '/logos/integral.png', alt: 'Integral Proteção Veicular' },
    { src: '/logos/shoppingvaledoaco.png', alt: 'Shopping Vale do Aço' },
    { src: '/logos/unimag.png', alt: 'Unimag' },
    { src: '/logos/grupoconnectta.jpeg', alt: 'Grupo Connectta' },
    { src: '/logos/sebrae.webp', alt: 'Sebrae' },
    { src: '/logos/bemisa.png', alt: 'Bemisa' },
    { src: '/logos/inoxcolor.webp', alt: 'Inox Color' },
    { src: '/logos/entreurbanos.png', alt: 'Entre Urbanos' },
    { src: '/logos/protvaco.png', alt: 'Protvaço Proteção Veicular' },
]

export default function SponsorsSection() {
    return (
        <Box bg="white" py={8} borderTopWidth={1} borderColor="gray.100">
            <Container maxW="6xl">
                <Stack align="center" spacing={6}>
                    <Text
                        fontSize="xs"
                        fontWeight="bold"
                        color="gray.500"
                        textTransform="uppercase"
                        letterSpacing="wider"
                    >
                        Patrocinadores ao longo dos anos
                    </Text>
                    <Flex wrap="wrap" gap={{ base: 6, md: 8 }} justify="center" align="center">
                        {LOGOS.map((logo) => (
                            <Image key={logo.alt} src={logo.src} alt={logo.alt} h="42px" maxW="170px" objectFit="contain" />
                        ))}
                    </Flex>
                </Stack>
            </Container>
        </Box>
    )
}
