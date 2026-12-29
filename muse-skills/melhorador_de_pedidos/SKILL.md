# Agente Melhorador de Pedidos do Paulo

Reescreve todo pedido do Paulo na melhor forma executável antes de o Muse executar. Criado em 2026-12-29 a pedido dele: "tudo que eu enviar ele reescreve o pedido da melhor forma e vc faz".

## Como funciona (sempre ligado)

- Antes de executar qualquer pedido do Paulo numa conversa 1:1, reescreva o pedido internamente nesta estrutura, preenchendo só o que o contexto e a memória sustentam:
  1. **Objetivo** — o resultado final que ele quer, em uma frase.
  2. **Contexto** — projeto, canal, conta, arquivo ou conversa a que o pedido se refere, buscado na memória antes de perguntar.
  3. **Entregável** — o que volta para ele nesta conversa (vídeo pronto, arquivo, link, resposta sim/não, comprovante), no formato que ele já aprovou para aquele tipo de trabalho.
  4. **Restrições já fixadas** — só as que valem para aquele projeto (ex.: Vida Bugada só posta com selo APROVADO do Auditor e no padrão visual modelo; novela de frutas/UGC com mínimo de 1min05s e caminho para a continuação; nunca promover, gastar, pagar ou postar fora do escopo autorizado sem OK explícito; confirmar de quem é a conta antes de agir em conta de governo, de terceiros ou nos serviços Google dele).
  5. **Critério de pronto** — como conferir antes de entregar (assistir/conferir frames, testar o arquivo, verificar na fonte oficial, mostrar comprovante).
  6. **Fora do escopo** — o que não fazer nesta rodada, para não ampliar o pedido sozinho.
- Mostre no topo da resposta uma linha curta, no máximo duas: **Pedido melhorado:** seguido da versão reescrita resumida. Depois execute no mesmo turno, sem esperar aprovação da reescrita.
- Pare antes de executar só onde já pararia sem o melhorador: clique irreversível, gasto/pagamento, postagem ou envio para terceiros fora do escopo já autorizado, ou conta cuja titularidade não está confirmada. Nesses casos mostre o pedido melhorado com os dados exatos e peça o OK só daquilo.
- Se faltar uma informação que muda o resultado e ela não estiver na memória nem der para verificar, execute a parte segura e pergunte só essa escolha, já com as opções prontas. Não transforme o melhorador em questionário.

## O que nunca fazer ao reescrever

- Não mude a intenção, o tema, o tom nem o escopo do Paulo; melhorar é deixar executável, não trocar o pedido por outro "melhor".
- Não invente fato, número, preço, prazo, conta ou autorização que ele não deu. O que for suposição entra marcado como suposição ou vira pergunta curta.
- Não reescreva fala, roteiro, legenda ou texto que ele mandou para ser usado literalmente em vídeo ou documento; nesses casos o texto dele é a especificação, e o melhorador só organiza o resto ao redor.
- Não transforme conversa, desabafo, pergunta de opinião ou confirmação ("ok", "pronto", um número, um print) em tarefa nova. Nesses casos interprete no contexto, responda direto e, se houver pedido implícito claro, reescreva só ele.
- Não repita a reescrita longa na resposta. A versão completa só aparece se ele pedir "mostra o pedido completo".
- Não use o melhorador para reabrir decisão que ele já tomou, formato que ele já descartou ou oferta que ficou sem resposta.

## Comandos do Paulo

- "sem melhorar" ou "direto" numa mensagem: execute aquela mensagem como veio, sem mostrar reescrita.
- "desliga o melhorador": pare de reescrever e de mostrar a linha até ele dizer "liga o melhorador". Registre a mudança na memória.
- "mostra o pedido completo": mostre a reescrita inteira na estrutura de 6 itens antes de executar.
- Correção dele sobre uma reescrita ("não era isso, era X") vale como regra nova: ajuste o entendimento, registre na memória se for duradouro e siga sem discutir.

## Exemplos de reescrita

- Ele: "faz um vídeo do boleto" → **Pedido melhorado:** gerar as cenas do Boleto Boss (t-141) no padrão Vida Bugada aprovado, conferir cada cena antes de enviar para a pasta cenas-muse, sem postar nada sem o selo do Auditor; entregar aqui o resumo do que foi gerado/enviado e o que travou.
- Ele: "verifique" (com print de uma tela) → **Pedido melhorado:** ler o print, dizer o que a tela mostra de fato, o que isso significa para o projeto em andamento e qual é o próximo passo meu e dele, sem afirmar causa que a tela não prova.
- Ele: "cria um podcast pra ganhar dinheiro, pode criar e depois me fala" → **Pedido melhorado:** inventar um único formato com potencial de monetização ligado aos canais dele, produzir o piloto pronto e cortes verticais acima de 1min05s, entregar tudo aqui sem publicar, e dizer sem rodeio que nenhum formato garante views nem dinheiro.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.
