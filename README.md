# Portal Técnico de Peças — Santos & Porto

Catálogo B2B de peças de reposição para empilhadeiras (**Hangcha, Toyota, Hyster, Yale, Heli, Linde, Still, Clark** e multimarcas) com **Modo ADM** integrado para precificação de revenda, gestão de especificações técnicas e orçamento rápido via WhatsApp.

## Recursos principais
- **1.000 peças cadastradas** nas **14 famílias técnicas** com códigos OEM equivalentes e especificações detalhadas (`data/catalog.json`).
- **1.000 fotos únicas** em alta resolução servidas localmente em `public/images/parts/`.
- **Layout industrial exclusivo Santos & Porto** (Azul Royal `#000AA1` + Amarelo `#FFBA00`), com sidebar fixa de famílias, filtros rápidos por linha de empilhadeira, paginação e alternância entre **Grade** e **Tabela Técnica**.
- **Modo ADM** (senha configurável em `data/catalog.json`):
  - Edição rápida inline de **Custo Fornecedor ↔ Margem (%) ↔ Preço de Venda Santos & Porto**.
  - Cadastro e edição completa de peças, upload de fotos e tabela dinâmica de especificações técnicas.
  - Reajuste de preços em massa (`%`) por categoria ou no catálogo todo.
  - Importação e exportação em lote (`CSV` e `JSON`).
- **Ferramentas de venda:** *Colar Lista de Códigos* + *Carrinho de Orçamento* com envio formatado para o WhatsApp da Santos & Porto e impressão em PDF.

## Como executar localmente
```bash
python3 server.py
```
Acesse no navegador: **http://127.0.0.1:8080**

## Estrutura do projeto
```text
santos-e-porto-pecas/
├── server.py               # Servidor HTTP + API REST + upload de fotos
├── data/
│   └── catalog.json        # Base persistente das 1.000 peças e configurações
└── public/
    ├── index.html          # Interface principal e modais
    ├── styles.css          # Identidade visual e layout responsivo
    ├── brand/              # Logo e favicon oficiais Santos & Porto
    ├── images/parts/       # 1.000 imagens únicas de peças
    ├── uploads/            # Fotos enviadas pelo Modo ADM
    └── js/
        ├── app.js          # Lógica do catálogo, orçamento e Modo ADM
        └── illustrations.js
```
