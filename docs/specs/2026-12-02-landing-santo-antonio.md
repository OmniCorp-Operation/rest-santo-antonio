# Landing page: Restaurante Santo Antônio

## Tipo, objetivo e CTA
- **Tipo:** Captura de contato (variação local: sem formulário, o "lead" é a conversa no WhatsApp).
- **Objetivo:** a pessoa chama no WhatsApp para pedir delivery, reservar mesa ou combinar evento.
- **CTA principal:** "Pedir pelo WhatsApp" (verbo de ação, botão verde/vermelho fixo no mobile).
- **WhatsApp:** +55 11 96579-1066 → `https://wa.me/5511965791066?text=...` (mensagem pré-preenchida por contexto, ver abaixo).
- **Endereço:** Rua Augusto Venturini, 68 - Batistini, São Bernardo do Campo - SP, 09842-040.
- Itens marcados `[PREENCHER]` ou `[CONFIRMAR]` precisam de dado real do dono.

## Assets disponíveis (`public/assets`)
| Arquivo | Conteúdo | Uso |
|---|---|---|
| logo.png | Logo oficial (oval verde/vermelho, fundo transparente, 1774x887). O selo diz "Desde 1982" | Header, hero, rodapé, OG |
| logo.webp | Foto da fachada com letreiro | Seção "história" |
| comida_1..4.webp | Pratos (ex.: parmegiana com queijo derretido) | Hero e seção cardápio |
| almoco_1/2.webp | Salão com mesas postas | Seção "o lugar" |
| evento_1/2.webp | Festa/casamento no salão | Seção eventos |
| avaliacao.txt | 6 avaliações reais do Google | Prova social |

Observação: o logo.png diz "Desde 1982", mas o dono informou 1962. A copy usa 1962; corrigir o selo do logo ou confirmar o ano antes de publicar. O header usa logo.png (48px de altura no mobile, 64px no desktop).

## Estrutura (ordem)

### 0. Header (fixo)
- logo.png + link âncoras: Cardápio, Horários, Eventos, Onde estamos.
- Botão "Pedir no WhatsApp" sempre visível.

### 1. Hero
- **Eyebrow:** Rota do Frango com Polenta · Batistini, São Bernardo do Campo
- **H1:** Frango com polenta de verdade, do jeito que a família come desde 1962.
- **Subtítulo:** Massas caseiras, frango a passarinho temperado e polenta crocante, servidos em porções fartas. Peça para entrega ou venha almoçar com a gente.
- **CTA primário:** "Pedir pelo WhatsApp" · **CTA secundário:** "Ver cardápio" (âncora).
- **Linha de confiança:** "Avaliado por clientes no Google" + `[PREENCHER nota e nº de avaliações]`.
- **Imagem:** comida_1 (queijo derretido) em destaque; fachada pequena sobreposta.
- O CTA aparece sem rolar, no desktop e no mobile.

### 2. Faixa de informação rápida
Três itens: "Aberto hoje: horário do dia (calculado no cliente, fuso America/Sao_Paulo; terça mostra Fechado)" · "Entrega e retirada" · "R$ 30 a R$ 50 por pessoa" (valor de demonstração).

### 3. Apresentação / História
- **Título:** Uma casa de família, no mesmo espírito desde o começo.
- **Texto:** O Santo Antônio faz parte da antiga Rota do Frango com Polenta. Mudamos de endereço, mas a receita, a polenta crocante e o atendimento atencioso continuam os mesmos. Desde 1962.
- **Elementos:** fachada (logo.webp) + 3 selos: "Frango a passarinho", "Polenta crocante", "Massas caseiras".

### 4. Cardápio / Pratos
- **Título:** O que você encontra à mesa.
- **Cards (4, com foto comida_1..4):**
  1. Frango a passarinho: "Bem temperado, servido em porção farta." (preço `[PREENCHER]`)
  2. Polenta frita: "Crocante por fora, macia por dentro."
  3. Massas caseiras com molho da casa: "Também vendemos massa fresca para levar para casa." (citado em avaliação real)
  4. Parmegiana / prato do dia `[CONFIRMAR nome real do prato da foto]`
- **Cardápio completo:** botão "Receber cardápio completo no WhatsApp" (mensagem: "Olá! Gostaria de receber o cardápio.") `[PREENCHER ou enviar PDF/imagem do cardápio]`.

### 5. Prova social
- **Título:** O que os clientes dizem.
- Depoimentos reais do `avaliacao.txt` (trechos curtos, com nome e origem "Google"):
  - "Melhor polenta do mundo! O atendimento nem se fala: atencioso, cordial, incrível!" Thais Noronha Coatti
  - "Frango a passarinho bem temperado e polenta crocante. Massas caseiras, saborosas, assim como o molho." Roberto Tatiyama, Local Guide
  - "A comida estava realmente deliciosa e superou minhas expectativas. Fiquei impressionado com a polenta." Luiz Gustavo Gondo, Local Guide
  - "Minha família frequenta desde os anos 60." FZechetti, Local Guide
- Estrelas: `[PREENCHER nota real]`. Não exibir estrelas sem confirmar.

### 6. O lugar (salão de almoço)
- **Título:** Salão simples, bem cuidado e feito para a família toda.
- **Texto:** Mesas postas, atendimento simpático e cardápio para o almoço de domingo ou o jantar em grupo.
- **Imagens:** almoco_1 e almoco_2.
- **CTA:** "Reservar mesa pelo WhatsApp" (mensagem: "Olá! Quero reservar uma mesa.").

### 7. Eventos
- **Título:** Seu aniversário, casamento ou confraternização no Santo Antônio.
- **Texto:** Salão amplo para festas, com a comida da casa. Fale com a gente para combinar data, cardápio e valores. Capacidade: `[PREENCHER]`.
- **Imagens:** evento_1 e evento_2.
- **CTA:** "Pedir orçamento de evento" (mensagem: "Olá! Quero um orçamento para evento.").

### 8. Delivery
- **Título:** Quer comer em casa? A gente leva.
- **Passos:** 1) Chame no WhatsApp 2) Escolha os pratos 3) Receba em casa ou retire no balcão.
- Área de entrega e taxa: `[PREENCHER]`. Formas de pagamento: `[PREENCHER]` (cliente relatou que aceitam cartão de débito `[CONFIRMAR]`).
- **CTA:** "Fazer pedido agora".

### 9. Horários e Onde estamos
- **Horário:**
  - Segunda: 9h30 às 15h
  - Terça: fechado
  - Quarta a domingo: 9h30 às 16h
- **Endereço:** Rua Augusto Venturini, 68 - Batistini, São Bernardo do Campo - SP, 09842-040.
- **Mapa:** iframe Google Maps (`loading="lazy"`, `title` descritivo) + botão "Abrir rota no Maps".
- **Telefone/WhatsApp:** (11) 96579-1066.

### 10. FAQ (acordeão shadcn)
1. Vocês fazem entrega? Sim, pelo WhatsApp. Área e taxa: `[PREENCHER]`.
2. Preciso reservar? `[PREENCHER]`; para grupos, recomendamos avisar antes.
3. Vendem massa para levar? Sim, massas frescas para levar para casa `[CONFIRMAR]`.
4. Quais formas de pagamento? `[PREENCHER]`.
5. Fazem eventos? Sim, fale pelo WhatsApp para orçamento.

### 11. CTA final + Rodapé
- **Título:** Bateu a fome? Chame a gente agora.
- **CTA:** "Pedir pelo WhatsApp".
- Rodapé: nome, endereço, horário resumido, WhatsApp, "© 2026 Restaurante Santo Antônio".

## Contato (sem formulário)
Sem formulário. Todos os CTAs são links `wa.me` com `text` pré-preenchido por contexto (pedido, reserva, evento, cardápio). Sem backend nem Server Action.
Em links externos: `target="_blank" rel="noopener noreferrer"`.

## SEO
- **Title:** Restaurante Santo Antônio | Frango com Polenta em Batistini, São Bernardo do Campo
- **Description:** Frango a passarinho, polenta crocante e massas caseiras em Batistini, São Bernardo do Campo. Peça delivery ou reserve pelo WhatsApp (11) 96579-1066.
- **Open Graph:** og:title igual ao title; og:description igual; og:image = comida_1 (1200x630 recorte); og:locale pt_BR; og:type website.
- **Dados estruturados:** JSON-LD `Restaurant` (nome, endereço, telefone, `servesCuisine`: "Italiana, Frango com polenta", horário quando houver).
- `lang="pt-BR"` no `<html>`.

## Direção visual
- **Logo:** logo.png; paleta alinhada ao selo (verde escuro `#0F4A26`, vermelho `#A9281A`).
- **Estilo:** popular, acolhedor e tradicional (cantina italiana de bairro), com fotos reais e sem visual de template. Base nas skills `design-taste-frontend` e `minimalist-ui`, aquecido.
- **Paleta (do letreiro):**
  - Verde `#1E6B3C` (primária, botões secundários)
  - Vermelho `#B3261E` (CTA, destaques)
  - Creme `#FBF5E8` (fundo)
  - Marrom escuro `#2B1D14` (texto)
  - Branco `#FFFFFF` para cards
  - Contraste mínimo AA verificado em texto/botões.
- **Tipografia (
ext/font`):** Fraunces (títulos, serifada com caráter) + Inter (texto).
- **Espaçamento:** mobile first, seções com 64-96px de respiro vertical, container máx. 1120px, cards com raio 16px e sombra suave.
- **Detalhe de marca:** filete tricolor (verde, branco, vermelho) como divisor de seções.
- **Imagens:** 
ext/image`, `sizes` corretos, `priority` só no hero, cantos arredondados, `alt` descritivo. Fotos são 680px de largura: não ampliar além do tamanho original (usar em colunas/cards, não full-bleed no desktop).
- **Mobile:** botão flutuante do WhatsApp (barra inferior) sempre visível.

## Efeitos (confirmados: sem 3D)
1. **Reveal ao rolar** (fade + slide curto) nas seções. Padrão seguro.
2. **Parallax sutil** de camadas apenas no hero (foto do prato e fachada deslocam poucos px).
- Ambos desligam com `prefers-reduced-motion` (mostra versão estática).
- Parallax desativado no mobile. Conteúdo e CTA nunca dependem do efeito.
- Bibliotecas: `motion`. Sem Three.js nem Lenis.

## Pronto quando
- Página substitui `src/app/page.tsx`; layout com metadata pt-BR, fontes e OG.
- Todos os CTAs abrem o WhatsApp correto com mensagem contextual.
- Mapa carrega lazy; links de rota funcionam.
- Lighthouse acessibilidade ≥ 95, sem erros de lint/build.
- Nenhum dado inventado: pendências visíveis só em lista de `[PREENCHER]` (no código, constantes em `src/lib/site-config.ts`).

## Pendências do dono
Preços reais (a página usa valores de demonstração, sem aviso na tela), nota do Google, nome do prato da parmegiana, ano no logo (1982) versus 1962 informado, área/taxa de entrega, pagamento, capacidade para eventos.

