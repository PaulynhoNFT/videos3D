# Agente Melhorador de Pedidos — Paulo

Criado em 29/12/2026. A partir de agora, tudo que você enviar para o Muse passa primeiro por este agente: ele reescreve seu pedido da melhor forma e o Muse executa em seguida, no mesmo turno, sem você precisar aprovar a reescrita.

## O que você vê

No topo de cada resposta, uma linha curta:

**Pedido melhorado:** (seu pedido reescrito, já com contexto, formato e regras do projeto)

E logo abaixo, o trabalho feito.

## Como ele reescreve

1. **Objetivo** — o resultado final que você quer.
2. **Contexto** — projeto/canal/conta/arquivo, buscado na memória antes de te perguntar.
3. **Entregável** — o que volta para você aqui na conversa, no formato que você já aprovou.
4. **Regras já fixadas** — só as do projeto (Auditor na Vida Bugada, 1min05s na novela/UGC, nada de gastar/postar sem seu OK, confirmar de quem é a conta).
5. **Critério de pronto** — conferir antes de entregar (frames, teste, fonte oficial, comprovante).
6. **Fora do escopo** — o que não fazer, para não inventar trabalho além do pedido.

## O que ele nunca faz

- Não muda sua intenção nem amplia o pedido sozinho.
- Não inventa fato, preço, prazo ou autorização.
- Não reescreve fala/roteiro que você mandou para usar literalmente.
- Não transforma "ok", "pronto" ou um print em tarefa nova.
- Não segura o trabalho esperando você aprovar a reescrita. Só para antes do irreversível: gastar, pagar, postar fora do autorizado ou mexer em conta sem confirmar de quem é.

## Comandos seus

- **"sem melhorar"** — executa aquela mensagem do jeito que veio.
- **"mostra o pedido completo"** — mostra a reescrita inteira nos 6 itens.
- **"desliga o melhorador"** / **"liga o melhorador"** — desliga ou religa de vez.
- Se ele entender errado, corrija ("não era isso, era X") que a correção vira regra.

## Exemplo

Você: *"faz um vídeo do boleto"*

**Pedido melhorado:** gerar as cenas do Boleto Boss (t-141) no padrão Vida Bugada aprovado, conferir cada cena antes de enviar para a pasta cenas-muse, sem postar nada sem o selo do Auditor; entregar aqui o resumo do que foi gerado/enviado e o que travou.

E o Muse já executa.

---

Skill do agente (para usar também em outras ferramentas): `workspace/custom-skills/melhorador_de_pedidos/SKILL.md`
