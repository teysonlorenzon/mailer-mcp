# mailer-mcp

Um servidor MCP para envio de e-mail via SMTP, construído com Node.js, Nodemailer e o Model Context Protocol.

## Visão geral

Este projeto expõe uma ferramenta MCP chamada `send_email` que permite a um cliente enviar e-mails usando SMTP. O servidor também registra um recurso de metadados `mailer://info` e um prompt `send_email_prompt` para facilitar a integração com clientes MCP.

## Funcionalidades principais

- Envia e-mails por SMTP usando `nodemailer`
- Conecta o servidor MCP via `stdio`
- Registra a ferramenta MCP `send_email`
- Fornece um prompt `send_email_prompt` para acionar o envio
- Expõe informações do servidor em `mailer://info`

## Estrutura do projeto

- `src/index.ts` - ponto de entrada que inicia o servidor MCP e conecta ao transporte stdio.
- `src/mcp.ts` - registra a ferramenta `send_email`, o recurso `mailer://info` e o prompt `send_email_prompt`.
- `src/email-service.ts` - implementa o serviço de envio de e-mail usando SMTP.
- `tests/helpers.ts` - utilitários de teste.
- `mcp.exemple.json` - exemplo de configuração de servidor MCP com variáveis SMTP.
- `mcp.json` - configuração local do servidor MCP.

## Requisitos

- Node.js v24 ou superior
- `npm`

## Instalação

```bash
npm install
```

## Configuração SMTP

O servidor usa as seguintes variáveis de ambiente para configurar o transportador SMTP:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true` ou `false`)
- `SMTP_USER`
- `SMTP_PASS`

### Exemplo de configuração

```json
{
  "mcpServers": {
    "mailer-mcp": {
      "command": "node",
      "args": ["src/index.ts"],
      "env": {
        "SMTP_HOST": "smtp.example.com",
        "SMTP_SECURE": "false",
        "SMTP_PORT": "587",
        "SMTP_USER": "your_username",
        "SMTP_PASS": "your_password"
      }
    }
  }
}
```

> Importante: não armazene credenciais reais em repositórios públicos.

## Uso

### Iniciar o servidor

```bash
npm start
```

O servidor aguarda conexões MCP via stdio e deve ser usado por um cliente MCP compatível.

### Como funciona o envio de e-mail

A ferramenta `send_email` aceita os seguintes parâmetros:

- `to` - destinatário do e-mail
- `subject` - assunto do e-mail
- `text` - corpo em texto simples
- `html` - corpo em HTML (opcional)

O campo `from` é preenchido automaticamente usando `SMTP_USER`.

#### Exemplo de chamada

```json
{
  "to": "destinatario@exemplo.com",
  "subject": "Olá",
  "text": "Este é um e-mail enviado pelo mailer-mcp."
}
```

## Prompt registrado

O prompt `send_email_prompt` gera a mensagem necessária para acionar a ferramenta `send_email` usando os mesmos parâmetros de entrada.

## Testes

Executar testes unitários:

```bash
npm test
```

Executar testes em modo observação:

```bash
npm run test:dev
```

## Scripts disponíveis

- `npm start` - inicia o servidor MCP
- `npm run dev` - inicia em modo desenvolvimento com watch e inspect
- `npm test` - executa testes
- `npm run test:dev` - executa testes em watch mode
- `npm run mcp:inspect` - executa o inspetor MCP (requere `@modelcontextprotocol/inspector`)

## Notas

- O servidor envia e-mails em texto simples por padrão.
- O suporte a HTML já está preparado no `send_email` e pode ser usado ao enviar o argumento `html`.
- Verifique as variáveis de ambiente SMTP antes de iniciar o servidor.
