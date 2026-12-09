---
titulo: Garimpo, o caçador de ofertas que ainda mora no meu PC
data: 2026-12-09
tema: Projetos
resumo: Um app que vigia as comunidades de promoção e confere o preço na loja. Ele funciona, mas ainda não está no ar.
capa: garimpo.png
alt: Bateia cheia de pepitas de ouro e etiquetas de preço, com uma linha de preço caindo até ela e um PC velho bege ligado ao lado
destaque: Fiz um app que vigia as comunidades de promoção, confere o preço na loja e me mostra só o que vale a pena. Ele funciona, mas ainda mora no meu PC.
---

No 11.11 deste ano eu tinha uma lista: braço articulado para o monitor, mouse, teclado, monitor, SSD e alguns acessórios. As ofertas aparecem o dia inteiro no Pelando, no Promobit e num monte de grupos do Telegram, e muitas somem em minutos. Ficar atualizando tudo isso na mão não dá.

Então fiz o Garimpo: um app só meu que vigia essas comunidades e me mostra o que interessa, já com o preço conferido na loja.

## Como ele funciona

Cada coisa que eu quero vira um **Alvo**. A partir daí, toda oferta faz o mesmo caminho:

```text
comunidades, Telegram e lojas
        ↓
leitura do post → conferência na loja → nota → Vitrine
```

1. **Coleta:** o app lê as ofertas novas do Pelando, do Promobit, do Gatry e do fórum do Hardmob, as vitrines de oferta de lojas como o KaBuM! e os grupos de promoção do Telegram. No Telegram ele só lê: nunca manda mensagem e não abre conversa pessoal.
2. **Leitura do post:** um parser tira do texto o total no cartão, as parcelas, os juros, o preço no Pix, o frete e o cupom.
3. **Conferência na loja:** ele segue o link até a loja, tira o rastreio e confere preço, parcelas e foto na própria página. Às vezes o post diz R$ 409 e a loja cobra 10x de R$ 51,11.
4. **Nota:** cada oferta ganha uma nota de 0 a 10, que mistura uma conta do algoritmo com a opinião da IA (o Haiku, o modelo mais leve do Claude).
5. **Vitrine:** a oferta aparece na tela na hora, sem recarregar a página. Quando um Alvo chega no preço que eu quero, toca um som e o aviso aparece em dourado. Mas só se o preço foi conferido na loja e o produto está à venda.

Por baixo tem Next.js, TypeScript, Tailwind e PostgreSQL, mais um worker em Node que faz o trabalho pesado. O tempo real é o próprio banco avisando o site (`pg_notify`), e o site empurrando a novidade para o navegador (SSE).

## Coleta educada

Um robô lendo sites o dia inteiro pode virar um incômodo. Por isso toda requisição passa pelas mesmas regras:

- respeita o robots.txt de cada site;
- espera de 5 a 10 segundos entre um pedido e outro à mesma loja;
- guarda as páginas em cache por 10 minutos;
- se o site reclama, com erro 429 ou 403, para de pedir àquele site por 1 hora, depois 6 e depois 24;
- nada de proxy nem disfarce.

Se um site bloqueia, fica bloqueado. O Hardmob passou a responder 403 e ficou pausado. Shopee e AliExpress barram robôs, então as ofertas de lá aparecem na Vitrine como "não conferidas".

## Feito em um dia

O Garimpo começou numa conversa com o Claude em 9 de novembro. Na manhã do dia 10, a ideia virou um kit: as regras do projeto, cinco telas desenhadas, os prompts de cada etapa e um diário de bordo. Às 18h20, faltando menos de seis horas para o 11.11, cortei boa parte do plano para caber no tempo. O código saiu à noite com o Claude Code, uma etapa por vez, cada uma com hora para acabar.

O que segurou tudo foi o diário. Cada sessão começa lendo onde a anterior parou, as decisões já tomadas e o próximo passo. Assim nenhuma sessão nova reabre o que já estava decidido.

Na manhã do 11.11, o Telegram já era a maior fonte, com 58 das 137 ofertas. E uma oferta nova levava de 6 a 8 segundos para ser conferida na loja.

## Até a Black Friday

Passado o 11.11, ele continuou crescendo:

- contas com login por e-mail ou pelo Google, cargos e permissões, e Alvos separados para cada pessoa;
- histórico de preço próprio, para mostrar se o desconto é de verdade;
- tela de cupons, tema claro e escuro, e uma área de admin com painel;
- um servidor MCP, para eu perguntar ao Claude pelas ofertas e pelos Alvos direto do chat.

Na semana da Black Friday, foram umas 33 mil ofertas em sete dias.

## Por que ainda não está no ar

Publicar o site é a parte fácil. Eu até testei na Vercel, com o banco no Supabase. O problema é o worker, o motor do Garimpo: ele escuta o Telegram, lê as comunidades, abre as lojas, chama a IA e grava tudo no banco, sem parar.

Isso não cabe numa hospedagem que só acorda quando alguém abre o site. Precisa de uma máquina ligada o tempo todo, com fôlego para muitas requisições e processamento. Ou seja, uma VPS ou uma nuvem paga todo mês.

Hoje o worker roda no meu PC, e quando eu desligo, a coleta para. Uma vez ele ficou parado desde o fim da tarde. Quando liguei de novo, entraram 938 ofertas atrasadas do Telegram em 20 minutos. Por isso o site ganhou um selo: "Ao vivo" quando o worker está de pé e "Coleta parada" quando ele some.

## O PC velho

A saída que escolhi foi montar um PC velho para ser o servidor aqui de casa. A ideia é ele ficar ligado direto, rodando o worker, e deixar o meu computador livre.

Quando ele estiver rodando, conto aqui como ficou.
