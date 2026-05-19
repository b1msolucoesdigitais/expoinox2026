'use client'

import { Box, Container, Text, Image, Stack, Flex } from '@chakra-ui/react'
import type { FlexProps } from '@chakra-ui/react'
import type { ReactNode } from 'react'

interface SponsorGroupProps {
    title: string
    children: ReactNode
    gap?: FlexProps['gap']
    justify?: FlexProps['justify']
    wrap?: FlexProps['wrap']
}

const SponsorGroup = ({
    title,
    children,
    gap = 8,
    justify = 'center',
    wrap = 'wrap',
}: SponsorGroupProps) => (
    <Stack align="center" spacing={4} w="full">
        <Text
            fontSize="xs"
            fontWeight="bold"
            color="gray.500"
            textTransform="uppercase"
            letterSpacing="wider"
        >
            {title}
        </Text>
        <Flex
            wrap={wrap}
            gap={gap}
            justify={justify}
            align="center"
            w="full"
        >
            {children}
        </Flex>
    </Stack>
)

export default function SponsorsSection() {
    return (
        <Box bg="white" py={8} borderTopWidth={1} borderColor="gray.100">
            <Container maxW="6xl">
                <Stack spacing={{ base: 12, md: 10 }}>

                    {/* Row 1: Diamante & Patrocínio */}
                    <Flex
                        direction={{ base: 'column', md: 'row' }}
                        gap={{ base: 8, md: 12 }}
                        align={{ base: 'center', md: 'flex-start' }}
                    >
                        <Box flex={{ base: 'auto', md: 1 }} w="full">
                            <SponsorGroup title="Patrocínio Diamante">
                                <Image
                                    src="/logos/aperam.png"
                                    alt="Aperam"
                                    h="46px"
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>

                        <Box flex={{ base: 'auto', md: 2.4 }} w="full">
                            <SponsorGroup
                                title="Patrocínio"
                                gap={{ base: 6, md: 4 }}
                                justify={{ base: 'center', md: 'space-between' }}
                                wrap={{ base: 'wrap', md: 'nowrap' }}
                            >
                                <Image
                                    src="/logos/vale.png"
                                    alt="Vale"
                                    h={{ base: '44px', md: '40px' }}
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/copasa.png"
                                    alt="Copasa"
                                    h={{ base: '44px', md: '40px' }}
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/unimedvaledoaco.png"
                                    alt="Unimed"
                                    h={{ base: '44px', md: '40px' }}
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/anhanguera.png"
                                    alt="Anhanguera"
                                    h={{ base: '44px', md: '40px' }}
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/paladar.png"
                                    alt="Paladar"
                                    h={{ base: '44px', md: '40px' }}
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>
                    </Flex>

                    {/* Row 2: Apoio, Promoção, Cerveja e Internet */}
                    <Flex
                        direction={{ base: 'column', md: 'row' }}
                        gap={{ base: 8, md: 12 }}
                        align={{ base: 'center', md: 'flex-start' }}
                    >
                        <Box flex={{ base: 'auto', md: 3 }} w="full">
                            <SponsorGroup title="Apoio">
                                <Image
                                    src="/logos/prefeituratimoteo.png"
                                    alt="Prefeitura de Timóteo"
                                    h="40px"
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/ace.png"
                                    alt="ACE/CDL"
                                    h="40px"
                                    objectFit="contain"
                                />
                                <Image
                                    src="/logos/unimidia.png"
                                    alt="Unimídia"
                                    h="40px"
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>

                        <Box flex={{ base: 'auto', md: 1 }} w="full">
                            <SponsorGroup title="Promoção">
                                <Image
                                    src="/logos/vox97.png"
                                    alt="Vox 97"
                                    h="50px"
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>

                        <Box flex={{ base: 'auto', md: 1 }} w="full">
                            <SponsorGroup title="Cerveja Oficial">
                                <Image
                                    src="/logos/amstel.png"
                                    alt="Amstel"
                                    h="50px"
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>

                        <Box flex={{ base: 'auto', md: 1 }} w="full">
                            <SponsorGroup title="Internet Oficial">
                                <Image
                                    src="/logos/claro.png"
                                    alt="Claro"
                                    h="50px"
                                    objectFit="contain"
                                />
                            </SponsorGroup>
                        </Box>
                    </Flex>

                </Stack>
            </Container>
        </Box>
    )
}
