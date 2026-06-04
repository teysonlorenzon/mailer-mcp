# mailer-mcp

Servidor MCP para envio de e-mail usando SMTP e o protocolo Model Context Protocol.

## O que este projeto faz

Este projeto expõe uma ferramenta MCP chamada `send_email` que envia mensagens de e-mail utilizando o Nodemailer e configurações SMTP fornecidas por variáveis de ambiente.

## Estrutura do projeto

- `src/index.ts` - ponto de entrada que conecta o servidor MCP ao transporte stdio.
- `src/mcp.ts` - registro da ferramenta `send_email`, recurso `mailer://info` e prompt `send_email_prompt`.
- `src/service.ts` - cria o transportador SMTP e envia o e-mail.
- `tests/helpers.ts` - utilitário para criar um cliente de teste MCP.
- `.vscode/mcp.json` - configuração local do servidor MCP e variáveis de ambiente SMTP.

## Requisitos

- Node.js v24 ou superior
- Dependências instaladas com `npm install`

## Instalação

```bash
npm install
```

## Configuração SMTP

O servidor usa as variáveis de ambiente abaixo para criar o transportador SMTP:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true` ou `false`)
- `SMTP_USER`
- `SMTP_PASS`

No projeto atual, essas variáveis estão configuradas em `.vscode/mcp.json` para uso local, mas você também pode defini-las no seu ambiente de execução.

### Exemplo de `.vscode/mcp.json`

```json
{
  "servers": {
    "mailer-mcp": {
      "command": "node",
      "args": [
        "--experimental-strip-types",
        "src/index.ts"
      ],
      "env": {
        "SMTP_HOST": "smtp.exemplo.com",
        "SMTP_PORT": "465",
        "SMTP_SECURE": "true",
        "SMTP_USER": "usuario@exemplo.com",
        "SMTP_PASS": "senha"
      }
    }
  }
}
```

> Atenção: nunca comite credenciais reais em repositórios públicos.

## Uso

### Iniciar o servidor MCP

```bash
npm start
```

O servidor escuta via stdio e deve ser usado por um cliente MCP ou pela integração do VS Code Copilot Chat.

### Enviar um e-mail

A ferramenta registrada é `send_email` e recebe os seguintes campos:

- `from` - endereço do remetente
- `to` - endereço do destinatário
- `subject` - assunto do e-mail
- `text` - corpo do e-mail em texto simples

#### Exemplo de payload

```json
{
  "from": "contato@exemplo.com",
  "to": "destinatario@exemplo.com",
  "subject": "Assunto do e-mail",
  "text": "Corpo do e-mail"
}
```

### Prompt para envio de e-mail

Também existe o prompt `send_email_prompt` para gerar mensagens que acionam a ferramenta `send_email`.

## Testes

```bash
npm test
```

### Testes em modo observação

```bash
npm run test:dev
```

## Scripts disponíveis

- `npm start` - inicia o servidor MCP
- `npm run dev` - inicia com `--watch` e `--inspect`
- `npm test` - executa os testes
- `npm run test:dev` - executa os testes em watch mode
- `npm run mcp:inspect` - abre o inspector MCP (se a ferramenta estiver instalada)

## Observações importantes

- O envio de e-mail acontece em texto simples (`text`).
- Se precisar de HTML, estenda `sendEmail` e `mailOptions` em `src/service.ts`.
- As credenciais SMTP devem ser mantidas seguras e não compartilhadas publicamente.
