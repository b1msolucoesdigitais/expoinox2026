'use client'

import { useEffect, useState } from 'react'
import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Heading,
  Text,
  Image,
} from '@chakra-ui/react'

interface StatItem {
  label: string
  value?: number // sem valor numérico, mostra `text`
  text?: string
  iconSrc: string
  suffix?: string
  prefix?: string
}

interface AnimatedCounterProps {
  value: number
  durationMs?: number
  prefix?: string
  suffix?: string
}

function AnimatedCounter({
  value,
  durationMs = 1200,
  prefix = '',
  suffix = '',
}: AnimatedCounterProps) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    let frameId: number
    const start = performance.now()

    const animate = (time: number) => {
      const progress = Math.min((time - start) / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out
      setCurrent(Math.floor(eased * value))
      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [value, durationMs])

  const formatted = current.toLocaleString('pt-BR')

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

export default function StatsSection() {
  const stats: StatItem[] = [
    { label: 'visitantes previstos', value: 35000, iconSrc: '/icone1.png' },
    { label: 'expositores esperados', value: 110, iconSrc: '/icone3.png', prefix: '~' },
    { label: 'de negócios gerados', text: 'Centenas', iconSrc: '/icone4.png' },
    { label: 'shows nacionais', value: 4, iconSrc: '/icone2.png' },
  ]

  return (
    <Box bg="gray.100" py={16}>
      <Container maxW="container.xl">
        <SimpleGrid columns={{ base: 2, lg: 4 }} spacing={10} alignItems="center">
          {stats.map((stat) => (
            <Stack key={stat.label} align="center" textAlign="center" spacing={3}>
              <Box
                w={16}
                h={16}
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Image
                  src={stat.iconSrc}
                  alt={stat.label}
                  w="full"
                  h="full"
                  objectFit="contain"
                />
              </Box>
              <Heading size="lg" color="brand.500">
                {stat.value === undefined ? (
                  stat.text
                ) : (
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                )}
              </Heading>
              <Text
                fontSize="sm"
                color="gray.700"
                textTransform="uppercase"
                fontWeight="bold"
              >
                {stat.label}
              </Text>
            </Stack>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}


