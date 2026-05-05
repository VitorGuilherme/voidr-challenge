# 🧪 Automationintesting — Test Automation Project

Projeto de automação de testes para [automationintesting.online](https://automationintesting.online), o **Restful Booker Platform**, cobrindo testes E2E de interface e testes de contrato de API.

---

## 📄 Test Plan

O test plan completo do projeto está disponível no link abaixo, cobrindo todos os casos de teste E2E e API, bugs encontrados e escopo de cobertura:

👉 [Acessar Test Plan](https://drive.google.com/file/d/1C8yiSDQHpZGp6QXs4hd_haA7wgmIeNua/view?usp=drive_link)

---

## 📋 Visão Geral

O objetivo deste projeto é validar de forma automatizada os principais fluxos de usuário e contratos de API da plataforma Restful Booker. A estratégia de testes adota duas camadas distintas:

- **Testes E2E (UI):** validam navegação, formulários e comportamento visual da aplicação via browser real.
- **Testes de API:** validam contratos, status codes, schemas de resposta e cenários negativos nos endpoints REST.

**Total de testes: 26 (13 E2E + 13 API)**

---

## 🚀 Stack Tecnológica

| Ferramenta | Justificativa |
|---|---|
| **Playwright** | Framework moderno com suporte nativo a múltiplos browsers, testes de API via `APIRequestContext`, relatórios HTML embutidos e paralelismo out-of-the-box. Elimina a necessidade de configurar ferramentas separadas para UI e API. |
| **TypeScript** | Tipagem estática reduz erros em tempo de desenvolvimento, melhora a autocomplete em Page Objects e facilita manutenção em times maiores. |
| **AJV + ajv-formats** | Biblioteca de validação JSON Schema de alta performance. Usada para contract testing nas respostas de API. |

---

## 🏗️ Arquitetura do Projeto

```
automationintesting/
│
├── .github/
│   └── workflows/
│       └── playwright.yml          # Pipeline CI/CD
│
├── pages/                          # Page Objects (POM)
│   ├── HomePage.ts
│   ├── AdminPage.ts
│   └── BookingPage.ts
│
├── tests/
│   ├── e2e/                        # Testes de interface
│   │   ├── home.spec.ts
│   │   ├── contact.spec.ts
│   │   ├── admin.spec.ts
│   │   └── rooms.spec.ts
│   └── api/                        # Testes de API
│       ├── auth.api.spec.ts
│       ├── booking.api.spec.ts
│       ├── room.api.spec.ts
│       └── message.api.spec.ts
│
├── utils/
│   ├── schemas/
│   │   └── api-schemas.ts          # Schemas AJV + interfaces TypeScript
│   ├── test-data/
│   │   └── fixtures.ts             # Dados de teste centralizados
│   └── helpers.ts                  # Funções utilitárias (auth, builders)
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Page Object Model (POM)

Cada página da aplicação é representada por uma classe TypeScript isolada. Os seletores ficam encapsulados no constructor e os métodos representam ações do usuário. Os testes nunca tocam em `page.locator()` diretamente — isso é responsabilidade exclusiva do Page Object.

**Vantagem prática:** quando um seletor muda na aplicação, você atualiza em um único lugar.

### Padrão AAA (Arrange, Act, Assert)

Todos os testes seguem o padrão explícito de três seções comentadas:

```typescript
test("should do something", async () => {
  // Arrange - prepara o estado inicial
  // Act     - executa a ação sendo testada
  // Assert  - verifica o resultado esperado
});
```

### Separação UI × API

Os dois projetos Playwright (`e2e` e `api`) rodam de forma independente, permitem falhas isoladas no CI e têm tempos de execução diferentes. Testes de API não sobem browser — são mais rápidos e estáveis, rodando em paralelo com mais workers.

---

## 🤖 Integração com LLM — Processo de Geração

Este projeto foi desenvolvido através de um fluxo estruturado de **prompt engineering colaborativo** entre **ChatGPT-4o** (para análise exploratória da aplicação e levantamento de escopo) e **Claude Sonnet** (para geração de código de produção e arquitetura).

O processo seguiu estas etapas:

1. **Análise de domínio com GPT-4o:** mapeamento dos endpoints disponíveis na API (`/api/booking`, `/api/room`, `/api/message`, `/api/auth`) e identificação dos fluxos críticos da UI via navegação assistida.

2. **Definição de arquitetura com Claude:** a partir do contexto de domínio levantado pelo GPT, o Claude recebeu um prompt estruturado com restrições claras (POM, AAA, TypeScript) e gerou a estrutura completa do projeto com raciocínio justificado para cada decisão arquitetural.

3. **Refinamento iterativo:** ajustes nos schemas AJV, tipagem das interfaces TypeScript e edge cases nos testes negativos foram realizados em rodadas adicionais de prompts específicos, tratando cada módulo como unidade de contexto separada para evitar degradação da qualidade.

4. **Validação humana:** cada arquivo gerado foi revisado para garantir consistência entre Page Objects, fixtures de dados e asserções nos specs.

Este fluxo humano + IA reduz em média 70% do tempo de scaffolding inicial, mantendo o engenheiro no papel de revisor arquitetural em vez de escritor de boilerplate.

---

## ⚙️ CI/CD — GitHub Actions

O workflow em `.github/workflows/playwright.yml` executa automaticamente em **push** e **pull_request** para as branches `master` e `develop`.

### Etapas do pipeline:

1. **Checkout** do repositório
2. **Setup Node.js 20** com cache de dependências npm
3. **`npm ci`** — instalação limpa e determinística
4. **`npx playwright install --with-deps chromium`** — instala apenas o browser necessário
5. **Execução dos testes E2E** — falha quebra o build (`continue-on-error: false`)
6. **Execução dos testes de API** — idem
7. **Upload do relatório HTML** como artifact (retido por 15 dias)
8. **Upload dos test results** (screenshots, traces) retido por 7 dias

Se qualquer teste falhar, o job retorna exit code não-zero e o PR não pode ser mergeado sem correção.

---

## ▶️ Como Rodar o Projeto

### Pré-requisitos
- Node.js >= 18
- npm >= 9

### Instalação

```bash
npm install
npx playwright install chromium
```

### Executar todos os testes

```bash
npm test
```

### Executar apenas testes E2E

```bash
npm run test:e2e
```

### Executar apenas testes de API

```bash
npm run test:api
```

### Abrir o relatório HTML

```bash
npm run test:report
```

### Executar um spec específico

```bash
npx playwright test tests/api/booking.api.spec.ts
```

---

## 🐛 Bugs Encontrados

### BUG-001 — Reserva de quartos retorna erro 409 intermitentemente e quebra a aplicação

**Severidade:** Alta  
**Área:** Fluxo de reserva (UI + API)

**Descrição:**  
Ao tentar reservar qualquer quarto, a aplicação pode exibir uma tela de erro completa ("This page couldn't load") e a requisição `POST /api/booking` retornar **HTTP 409 Conflict**. O comportamento é intermitente e não está restrito a um quarto específico — foi observado no **Suite Room**, no **Double Room** e em outros quartos disponíveis. Nenhuma confirmação de reserva é exibida ao usuário quando o erro ocorre.

**Passos para reproduzir:**
1. Acessar a página inicial em [automationintesting.online](https://automationintesting.online)
2. Localizar qualquer card de quarto disponível
3. Clicar em **Book** e selecionar datas disponíveis
4. Preencher os dados do hóspede e confirmar
5. Repetir com diferentes quartos — o erro 409 pode ocorrer em qualquer um deles

**Resultado esperado:** Modal "Booking Confirmed" exibido com as datas da reserva.  
**Resultado obtido:** Tela de erro no browser + resposta `409 Conflict` na requisição `booking` (Network tab).

**Observação:** O 409 indica conflito de reserva nas datas selecionadas, sugerindo que o backend não exibe adequadamente a disponibilidade real antes de permitir o envio do formulário, ou que o estado de disponibilidade não é atualizado corretamente no lado do cliente.

---

### BUG-002 — Link "Amenities" na navegação não direciona para nenhuma página

**Severidade:** Média  
**Área:** Navegação (UI)

**Descrição:**  
O item **Amenities** presente na barra de navegação não executa nenhuma ação ao ser clicado. Nenhum redirecionamento ocorre, nenhuma âncora é ativada e nenhuma seção da página é exibida.

**Passos para reproduzir:**
1. Acessar qualquer página do site
2. Clicar no link **Amenities** na barra de navegação

**Resultado esperado:** Usuário é direcionado para a seção ou página de amenidades.  
**Resultado obtido:** Nenhuma ação — o usuário permanece na mesma posição da página.

---

## 🧠 Possíveis Melhorias Futuras

- Autenticação via `storageState` do Playwright para reaproveitar sessão entre testes E2E
- Execução multi-browser (Firefox, WebKit) no CI
- Integração com Allure Reports para histórico de resultados
- Testes de acessibilidade com `@axe-core/playwright`
- Tagging de testes (`@smoke`, `@regression`) para execução seletiva
- Testes de timeout e mock de falhas de rede para validar feedback ao usuário em falhas silenciosas do backend
- Cobertura de rate limiting no formulário de contato (múltiplos envios consecutivos são aceitos sem restrição)
- Contract diffing automático no CI a partir de uma spec OpenAPI, reduzindo a manutenção manual dos schemas AJV
