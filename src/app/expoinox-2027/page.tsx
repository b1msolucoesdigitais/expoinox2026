'use client'

import { Box, Container, Stack, Text, Heading, SimpleGrid, List, ListItem, Image } from '@chakra-ui/react'
import PageHeader from '@/components/PageHeader'
import StatsSection from '@/components/StatsSection'

const PUBLICO = [
  ['Empresários, investidores e formadores de opinião', 'lideranças interessadas em oportunidades de negócios, projetos sustentáveis, inovação e desenvolvimento regional.'],
  ['Profissionais da indústria', 'representantes da indústria de transformação do aço inoxidável e de suas cadeias produtivas, fornecedores, distribuidores e prestadores de serviços.'],
  ['Empresários do comércio e do setor de serviços', 'empreendedores em busca de novos mercados, fornecedores, parcerias comerciais e oportunidades de expansão.'],
  ['Estudantes, pesquisadores e empreendedores', 'pessoas interessadas em tecnologia, inovação, sustentabilidade, conhecimento e novas tendências de mercado.'],
  ['Sociedade civil', 'moradores de Timóteo e de todo o Vale do Aço que encontram na feira um espaço de integração, cultura, lazer, entretenimento e valorização regional.'],
]

const NOVIDADES = [
  ['Atrações musicais nacionais', 'O evento contará com shows de artistas nacionais em todos os dias da programação, ampliando o potencial de público e proporcionando uma experiência ainda mais completa aos visitantes.'],
  ['Entrada gratuita nos três dias', 'O acesso à feira será gratuito durante os três dias, mediante retirada antecipada de ingresso e cadastro pelo aplicativo Clube MaisVip. A iniciativa permitirá maior controle, organização e planejamento do acesso ao evento.'],
  ['Novo formato de programação', 'A feira funcionará das 18h às 23h. Após o encerramento do horário de visitação, terão início as apresentações musicais, proporcionando uma programação que integra negócios, entretenimento e relacionamento.'],
  ['105 estandes e diferentes segmentos', 'Serão disponibilizados 105 estandes, distribuídos entre as áreas comercial, industrial, supermercadista e espaços especiais, ampliando a diversidade de expositores e oportunidades de negócios.'],
  ['Expectativa de 35 mil visitantes', 'A expectativa é receber aproximadamente 35 mil pessoas ao longo dos três dias de evento, fortalecendo o potencial de exposição das marcas e de geração de negócios.'],
  ['Ingressos gratuitos exclusivos para os clientes dos expositores', 'Cada empresa participante terá direito a 210 ingressos gratuitos, disponibilizados on-line, sendo 70 para cada dia da feira. Uma oportunidade para convidar, presentear e proporcionar uma experiência especial aos seus melhores clientes e parceiros comerciais.'],
  ['Escolha antecipada dos melhores espaços', 'A contratação antecipada do estande garante ao expositor a oportunidade de escolher previamente os espaços e posicionamentos disponíveis na feira, ampliando suas possibilidades de visibilidade, circulação de visitantes e geração de negócios.'],
  ['Encontro e capacitação dos expositores', 'Trinta dias antes da realização do evento, será promovida uma reunião exclusiva com os expositores para entrega dos kits de participação, alinhamento operacional e capacitação comercial. O encontro tem como objetivo preparar as empresas para uma participação estratégica, organizada e produtiva, permitindo que aproveitem ao máximo as oportunidades proporcionadas pela EXPOINOX.'],
]

const ESTRATEGIAS = [
  ['Retirada antecipada e on-line dos ingressos', 'utilização do Clube MaisVip para organizar o acesso à feira e gerar uma base de dados qualificada, permitindo maior conhecimento do perfil dos visitantes e dos convidados das empresas expositoras.'],
  ['Integração entre feira e programação de shows', 'conexão entre as atividades comerciais e as atrações musicais, estimulando a permanência do público e garantindo movimentação ao longo dos três dias de evento.'],
  ['Ampliação da participação de expositores e marcas', 'expansão do número de stands e empresas participantes, aumentando a diversidade de produtos, serviços e oportunidades de negócios, com a expectativa de superar os resultados das edições anteriores.'],
]

const MOTOR = [
  ['Geração de negócios e oportunidades', 'milhões de reais movimentados anualmente, com negócios realizados durante o evento e oportunidades comerciais que continuam gerando resultados no pós-feira.'],
  ['Fortalecimento da economia regional', 'impacto direto em diversos setores, como comércio, hotelaria, gastronomia, transporte, serviços e lazer, beneficiando empresas e empreendedores de toda a região.'],
  ['Presença consolidada no calendário regional', 'há oito edições, a Expo Inox integra o calendário de grandes acontecimentos de Timóteo, criando expectativa, mobilizando empresas e atraindo visitantes a cada nova realização.'],
  ['Referência em público e visitação', 'nas últimas edições, a Expo Inox alcançou expressivos resultados de público, consolidando-se como um dos principais eventos de grande circulação de pessoas do Vale do Aço, com recordes de visitação entre 2022 e 2024.'],
]

const EIXOS = [
  ['Desenvolvimento Sustentável', 'Valorizar e dar visibilidade a projetos, empresas e soluções comprometidos com a responsabilidade ambiental, a inovação sustentável, o uso eficiente dos recursos naturais e a transição para uma economia de baixo carbono. Incentivar práticas que conciliem desenvolvimento econômico, preservação ambiental e geração de valor para as futuras gerações.'],
  ['Economia Criativa', 'Valorizar negócios e iniciativas que conectam cultura, design, comunicação e tecnologia para transformar ideias em produtos, serviços e experiências de valor. Estimular a criatividade como motor de inovação, geração de renda, fortalecimento de marcas e criação de novas oportunidades de negócios para a economia regional.'],
  ['Desenvolvimento Sociocultural', 'Promover iniciativas que valorizem a identidade, a história e as manifestações culturais de Timóteo e do Vale do Aço, incentivando a inclusão social, a educação e a participação da comunidade. Criar oportunidades de integração por meio da cultura, do conhecimento e do entretenimento, fortalecendo o sentimento de pertencimento e aproximando a população da Expo Inox.'],
]

function Bullets({ items }: { items: string[][] }) {
  return (
    <List spacing={3} color="gray.700">
      {items.map(([title, text]) => (
        <ListItem key={title}>
          • <b>{title}:</b> {text}
        </ListItem>
      ))}
    </List>
  )
}

export default function ExpoInox2027Page() {
  return (
    <Box>
      <PageHeader
        title="Expoinox 2027"
        subtitle="9ª edição · de 19 a 21 de agosto. Uma nova edição vem aí."
      />

      <Container maxW="container.xl" py={16}>
        <Stack spacing={16}>
          {/* Sobre a feira */}
          <Box>
            <Text fontWeight="bold" color="brand.500" textTransform="uppercase" letterSpacing="wider" mb={2}>
              Sobre a feira
            </Text>
            <Heading size="lg" mb={4} color="brand.900">
              Expo Inox: a feira que movimenta o Vale do Aço
            </Heading>
            <Stack spacing={4} fontSize="lg" color="gray.700">
              <Text>
                A Expo Inox nasceu com o propósito de impulsionar o desenvolvimento econômico de
                Timóteo e das cidades que integram o Vale do Aço. Lançada em 2017, a iniciativa
                chega, em 2027, a uma trajetória de 10 anos, com oito edições realizadas e uma
                história marcada pelo fortalecimento dos negócios, pela geração de oportunidades e
                pela valorização da economia regional.
              </Text>
              <Text>
                Ao longo dos anos, o evento se consolidou como uma das principais vitrines de
                negócios da região, reunindo indústria, comércio, serviços, tecnologia e poder
                público em um mesmo ambiente, promovendo conexões, estimulando parcerias e
                aproximando empresas, consumidores e investidores.
              </Text>
              <Text>
                Em 2027, a Expo Inox chega à sua <b>9ª edição</b>, mantendo sua essência como feira
                de negócios, mas ampliando sua proposta de valor, com mais conteúdo,
                relacionamento, inovação e experiências para expositores e visitantes.
              </Text>
              <Text>
                Hoje, a Expo Inox ocupa uma posição de destaque no calendário anual de Timóteo,
                sendo reconhecida como um dos acontecimentos de maior impacto econômico e social da
                cidade. Sua realização movimenta milhares de pessoas, aquece o comércio, fortalece
                o setor de serviços, impulsiona a rede hoteleira e proporciona oportunidades para
                diferentes segmentos da economia.
              </Text>
              <Text>
                Seu impacto vai além dos dias de realização. A feira fortalece o sentimento de
                pertencimento da população, valoriza a identidade industrial do município e projeta
                Timóteo e o Vale do Aço como importantes polos de desenvolvimento e oportunidades.
              </Text>
              <Text>
                A relevância comercial do evento também merece destaque. Segundo fontes ligadas à
                CDL de Timóteo, o período de realização da Expo Inox está entre as três datas de
                maior movimentação comercial para o município, aproximando-se de períodos
                tradicionalmente fortes para o varejo, como o Natal e o Dia das Mães.
              </Text>
              <Text fontWeight="bold" color="brand.900">
                Mais do que uma feira, a Expo Inox é um ambiente de negócios, desenvolvimento,
                conexões e oportunidades. Um evento que movimenta a economia, valoriza a região e
                ajuda a construir o futuro do Vale do Aço.
              </Text>
            </Stack>
          </Box>

          <Image
            src="/feirastands.png"
            alt="Vista geral dos stands da Expo Inox"
            w="full"
            rounded="2xl"
            boxShadow="2xl"
          />

          <StatsSection />

          {/* Objetivo e público-alvo */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
            <Box>
              <Heading size="lg" mb={4} color="brand.900">
                Objetivo
              </Heading>
              <Stack spacing={4} color="gray.700">
                <Text>
                  A EXPOINOX nasceu com o propósito de impulsionar o desenvolvimento econômico de
                  Timóteo e de todo o Vale do Aço, criando um ambiente favorável à geração de
                  negócios, à atração de investimentos e ao fortalecimento das empresas e
                  instituições que movimentam a economia regional.
                </Text>
                <Text>
                  Mais do que realizar uma feira, nosso objetivo é construir uma plataforma
                  permanente de oportunidades, capaz de gerar resultados a médio e longo prazo,
                  estimular parcerias estratégicas e consolidar a imagem do Vale do Aço como um
                  importante polo de indústria, inovação, tecnologia, comércio e serviços.
                </Text>
                <Text>
                  Desde 2017, a EXPOINOX atua como agente de desenvolvimento econômico, empresarial
                  e cultural, ampliando conexões e movimentando diferentes setores da economia. Sua
                  realização impacta diretamente a cadeia produtiva do turismo, da hotelaria, da
                  gastronomia, do comércio, do entretenimento e dos serviços, atraindo visitantes,
                  impulsionando o consumo e gerando oportunidades para os empreendedores locais.
                </Text>
                <Text fontWeight="bold" color="brand.900">
                  Nosso propósito é fazer da EXPOINOX muito mais do que um evento anual: uma
                  plataforma de desenvolvimento regional, capaz de conectar pessoas, empresas,
                  instituições e investimentos, criando oportunidades que ultrapassam os dias de
                  realização da feira.
                </Text>
              </Stack>
            </Box>

            <Box>
              <Heading size="lg" mb={4} color="brand.900">
                Público-alvo
              </Heading>
              <Text color="gray.700" mb={4}>
                A EXPOINOX é um evento de caráter multissetorial, que reúne diferentes públicos em
                torno de oportunidades de negócios, desenvolvimento, conhecimento, inovação e
                relacionamento. Seu público contempla:
              </Text>
              <Bullets items={PUBLICO} />
              <Text fontWeight="bold" color="brand.900" mt={4}>
                A EXPOINOX conecta quem produz, quem empreende, quem investe e quem acredita no
                potencial de desenvolvimento do Vale do Aço.
              </Text>
            </Box>
          </SimpleGrid>

          {/* Principais novidades 2027 */}
          <Box>
            <Heading size="lg" mb={2} color="brand.900">
              Principais novidades para 2027
            </Heading>
            <Text fontSize="lg" color="gray.700" mb={2}>
              Uma nova experiência para expositores, visitantes e parceiros.
            </Text>
            <Text color="gray.700" mb={8}>
              A 9ª edição da EXPOINOX chega com novidades estratégicas, ampliando as oportunidades
              de negócios, entretenimento, relacionamento e visibilidade para as empresas
              participantes. Confira os principais destaques:
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              {NOVIDADES.map(([title, text], i) => (
                <Box key={title} p={6} bg="white" rounded="xl" boxShadow="md" borderTop="4px solid" borderColor="brand.500">
                  <Heading size="sm" mb={2} color="brand.900" textTransform="uppercase">
                    {i + 1}. {title}
                  </Heading>
                  <Text color="gray.700">{text}</Text>
                </Box>
              ))}
            </SimpleGrid>
            <Text fontWeight="bold" fontSize="lg" color="brand.900" mt={8} textAlign="center" textTransform="uppercase">
              Expoinox 2027: mais negócios, mais conexões, mais experiências e novas oportunidades
              para o Vale do Aço.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
            <Box>
              <Heading size="md" mb={4} color="brand.900">
                Estratégias para atrair e ampliar o público
              </Heading>
              <Bullets items={ESTRATEGIAS} />
            </Box>
            <Box>
              <Heading size="md" mb={4} color="brand.900">
                Expo Inox: um motor de desenvolvimento para Timóteo e o Vale do Aço
              </Heading>
              <Bullets items={MOTOR} />
            </Box>
          </SimpleGrid>

          {/* Missão e Visão */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={12}>
            <Box>
              <Heading size="lg" mb={4} color="brand.900">
                Missão
              </Heading>
              <Text color="gray.700">
                Promover um ambiente inclusivo e colaborativo de negócios, conexões e experiências,
                capaz de impulsionar o desenvolvimento econômico e social de Timóteo e do Vale do
                Aço. Oferecer excelência aos expositores e visitantes, estimular oportunidades,
                fortalecer o empreendedorismo regional e valorizar a cultura e o entretenimento por
                meio de uma programação diversificada de shows e atrações.
              </Text>
            </Box>
            <Box>
              <Heading size="lg" mb={4} color="brand.900">
                Visão
              </Heading>
              <Text color="gray.700">
                Ser reconhecida como uma das principais plataformas de desenvolvimento, negócios e
                experiências do interior do Brasil, impulsionando a transformação de Timóteo e do
                Vale do Aço em uma região cada vez mais inovadora, sustentável e socialmente
                desenvolvida. Consolidar a Expo Inox como referência nacional em eventos regionais,
                conectando empresas, investidores, instituições e pessoas na construção de novas
                oportunidades para o futuro.
              </Text>
            </Box>
          </SimpleGrid>

          <Box>
            <Heading size="lg" mb={4} color="brand.900">
              Principais eixos 2027
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
              {EIXOS.map(([title, text]) => (
                <Box key={title}>
                  <Heading size="md" mb={2} color="brand.900">
                    {title}
                  </Heading>
                  <Text color="gray.700">{text}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
