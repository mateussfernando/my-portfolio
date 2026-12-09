---
titulo: Como o quarto foi feito
data: 2026-12-05
tema: Projetos
resumo: Pixel art, Blender e um truque para ter luz bonita sem pesar.
capa: quarto.webp
alt: A mesa com monitor, teclado arco-íris e neon rosa na parede
---

O quarto que você atravessou para chegar aqui tem quase 10 mil faces, e boa parte é cabo. Nada ali é um modelo complicado: quase tudo é caixa, cano ou peça torneada. O que engana o olho são as texturas em pixel art e a luz.

## A luz já vem pronta

Ela foi calculada antes, no Blender, e salva em quatro imagens. A primeira, colorida, guarda o neon da rua e o LED da mesa. As outras três são em preto e branco: a luz do monitor, a lâmpada do corredor e as sombras dos cantos. No navegador, é só somar:

```glsl
vec3 luz = neon     * rua
         + monitor  * tela
         + lampada  * corredor
         + sombras  * noite;
```

Por isso a lâmpada pode piscar e o monitor pode acender sem pesar: a conta difícil já foi feita.

## Pequeno de propósito

As texturas são desenhos pequenos: a porta inteira tem 256 por 576 pontos. Já a cena é desenhada no tamanho da sua tela, então cada ponto aparece com a borda reta. É o que dá cara de jogo antigo sem embaçar.

## A mesa é a minha

Monitor no braço a gás, notebook na bandeja, teclado arco-íris e headset largado em cima do mousepad. Só a caneca é inventada.
