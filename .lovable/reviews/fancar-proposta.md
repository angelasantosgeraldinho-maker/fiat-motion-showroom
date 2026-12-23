# Proposta para o site Fancar Fiat

## Objetivo e direção visual
Site público da Fancar Fiat para apresentar veículos novos e seminovos e encaminhar visitantes às unidades de Cianorte e Goioerê.

A abertura terá os carros em destaque sobre letras grandes, com veículos laterais menores e desfocados. As trocas combinarão deslocamento, escala e mudança de cor do fundo, seguindo a referência HalvenMotos: transição de 1.400 ms, pausa de 2 segundos, setas, gesto de arrastar e controle para pausar. O texto e os controles permanecerão imóveis. A opção de reduzir movimentos será respeitada.

Usaremos a identidade Fancar/Fiat e fotos reais de referência, não imagens geradas de veículos nem motos do primeiro anexo. Celulares terão composição própria, navegação compacta e filtros recolhíveis, sem impedir a rolagem vertical.

## Arquitetura proposta
- Aplicação web em TanStack Start e TypeScript, compatível com este projeto; não adotaremos a sugestão de Next.js/Vercel do anexo.
- Lovable Cloud para cadastro persistente de veículos, imagens e consultas comerciais, quando começarmos a implementação após a aprovação.
- Separação entre catálogo público, atendimento, futuros arquivos 3D e futura área fiscal restrita.
- Menu público: Início, Novos, Seminovos, Sobre a Fancar e Contato. Catálogo 3D será acrescentado na fase 2.
- Página individual por veículo, com fotos, dados confirmados e consulta de condições.
- Contatos por unidade; WhatsApp somente com número confirmado para esse canal.

## Modelo de dados
- Modelos e versões: nome, marca e referências oficiais.
- Veículos: modelo/versão, ano, categoria novo/seminovo, preço em centavos quando confirmado, data de atualização, disponibilidade e atributos conhecidos.
- Dados técnicos: motor, potência, torque, câmbio, combustível, consumo, dimensões, porta-malas e itens de série, com fonte e data de confirmação.
- Mídias: fotos reais, origem e futuros arquivos 3D licenciados.
- Unidades: endereços e canais de atendimento confirmados.
- Consultas comerciais: veículo de interesse, unidade, contato e consentimento necessário ao atendimento.

O catálogo virá dos cadastros, não de uma lista fixa no código. Na fase fiscal, serão acrescentados clientes, operações, regras tributárias versionadas, rascunhos de documentos e auditoria, após definição das permissões e aprovação do contador.

## Primeira fase: estoque e catálogo
1. Criar a navegação pública e o carrossel animado adaptado aos quatro carros solicitados.
2. Cadastrar Fastback 2027, Toro 2027, Cronos 2027 e Argo X 2027 como catálogo inicial solicitado, sem afirmar disponibilidade física.
3. Confirmar versões, fotos e fichas antes de apresentá-las como dados do ano 2027. O site oficial consultado confirma Fastback e Toro 2027; o conteúdo inicial consultado não confirma Cronos ou a denominação Argo X 2027.
4. Mostrar preço, dados técnicos e disponibilidade desconhecidos como “Sob consulta”. Não cadastrar seminovos fictícios.
5. Criar filtros úteis para os dados disponíveis, detalhes dos veículos, informações institucionais e contato por unidade.
6. Testar navegação, busca e detalhes no computador e no celular, incluindo 360 px, além de teclado e redução de movimento. Apresentar os resultados antes de encerrar a fase.

## Fases seguintes, uma por vez
- **Fase 2 — Catálogo 3D:** visualizador com giro, zoom e cores somente com arquivos oficiais ou licenciados fornecidos pela Fancar/Stellantis. Sem arquivos, manter fotos, sem carro genérico. Testar carregamento e alternativa estática.
- **Fase 3 — Painel fiscal:** área separada e restrita com Veículo, Cliente, Operação, Tributos, NF-e, RENAVE e Integrações. Exige definição de perfis, 2FA, contador, regras vigentes, certificado e provedores homologados. Validar normas atuais na implementação; iniciar em homologação e testar rejeições, duplicidade e permissões.
- **Fase 4 — API para IAs:** consultas e rascunhos com escopos mínimos, documentação e webhooks. Emissão e cancelamento exigirão aprovação humana; testar idempotência e proteção de dados.

As fases 2–4 não serão simuladas como funções prontas durante a primeira entrega.

## Pendências do cliente
### Para confirmar o catálogo comercial
- Logo oficial e eventuais regras de identidade.
- Estoque real, versões exatas, preços e fichas técnicas 2027 dos quatro modelos; confirmar “Argo X”.
- Fotos das unidades reais quando disponíveis.
- Número de WhatsApp autorizado e responsável que receberá as consultas comerciais.

### Para fases futuras
- Arquivos 3D licenciados.
- CNPJs por unidade, regime tributário, contador responsável e regras aprovadas.
- Provedor fiscal, certificado A1 e integrador RENAVE homologado.
- Integrações autorizadas com sistemas atuais e responsáveis pelos acessos.

Os dados corporativos dos anexos poderão compor a apresentação institucional, sem transformar estimativas de equipe, faturamento ou missão em fatos. A aprovação autoriza começar somente a fase 1; as demais terão sua própria validação.
