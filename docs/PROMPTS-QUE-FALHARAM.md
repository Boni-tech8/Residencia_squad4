# AcessForge: prompts que falharam

## 1. A senha de "falta contexto" aparecia como sugestão
- **Prompt:** "...responda exatamente: PRECISA_DE_CONTEXTO."
- **Falha:** o código só reconhecia a resposta com o ponto final. Sem o ponto, ou entre aspas, o texto `PRECISA_DE_CONTEXTO` era mostrado como sugestão, com o botão "Aplicar sugestão".
- **Ajuste:** o backend reconhece a sentinela com ou sem pontuação, aspas ou maiúsculas.
- **Validação:** reproduzido com respostas simuladas do modelo; 4 testes automatizados em `ai-prompts.test.js`.

## 2. O prompt pedia contexto que o plugin não enviava
- **Prompts:** nome acessível e texto alternativo.
- **Falha:** o plugin mandava `context` vazio e, no lugar do texto visível, a descrição do erro. A pessoa era orientada a dar contexto sem ter onde digitar.
- **Ajuste:** o plugin envia o texto visível encontrado pela análise e ganhou um campo de descrição em cada ocorrência V-02 e V-03.
- **Validação:** build e checagem de tipos do plugin; requisição conferida na interface com backend simulado.

## 3. Os limites do chat não valiam
- **Prompt:** chat v2, com contexto de até 3.500 caracteres.
- **Falha:** a conversa e o contexto inteiro eram serializados em um único JSON; um contexto de 100 mil caracteres chegou completo ao modelo.
- **Ajuste:** envio como mensagens separadas, com os limites aplicados e teto de tokens de saída.
- **Validação:** teste automatizado confere quantidade e tamanho das mensagens.

## Como o output da IA é validado
A detecção de problemas é feita por regras, não pela IA. Nenhuma sugestão é aplicada sem clique em "Aplicar sugestão". A qualidade do texto gerado por um modelo real ainda não foi medida de forma sistemática.
