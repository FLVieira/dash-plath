# Dashboard de Gerenciamento de Eventos

Uma aplicação web para gerenciamento de eventos, com listagem, criação/edição de eventos e filtros por tipo e data. Para logar, use qualquer email e uma senha maior que 8 dígitos.

## Decisões Técnicas

- **React**: Escolhido para criar uma interface dinâmica e baseada em componentes, promovendo reutilização e facilidade de manutenção.
- **TypeScript**: Adotado para garantir segurança de tipos em componentes, respostas da API e estado, minimizando erros em tempo de execução.
- **Tailwind CSS**: Utilizado para estilização utilitária, permitindo desenvolvimento rápido e design consistente e responsivo.
- **MirageJS**: Implementa um servidor de API mockado para simular interações com o backend, possibilitando desenvolvimento frontend independente.
- **react-toastify**: Fornece notificações visuais elegantes para feedback de usuário em casos de sucesso ou erro.
- **Vite**: Selecionado como ferramenta de build por sua inicialização rápida e builds otimizadas, ideal para desenvolvimento ágil.
- **shadcn/ui**: Oferece componentes de interface pré-construídos e personalizáveis, garantindo acessibilidade e um visual polido.
- **Camada de Serviços**: Abstrai interações com a API em funções reutilizáveis, facilitando manutenção e testes.
- **Paginação**: Suporta respostas de API paginadas para manipulação eficiente de dados, com mock simulando paginação no servidor.
- **Bun**: Escolhido como alternativa ao Node.js por sua **performance superior** (execução de scripts e instalação de pacotes até 3x mais rápida), **suporte nativo a TypeScript e JSX** sem configuração extra, **menor consumo de recursos** e compatibilidade com APIs do Node.js. Isso otimiza o fluxo de desenvolvimento local, especialmente em projetos com builds frequentes. Node.js é mantido como opção para maior compatibilidade em ambientes como Windows sem WSL.

Observações: para uma aplicação real, são necessários mais testes e também uso de um padrão na ferramenta de linting. Caso a complexidade crescesse provavelmente eu optaria po Jotai, Zustand ou o próprio React Context para gerenciamento de estado global.

## Como Começar

# Pré-requisitos

- **Node.js** (versão 18 ou superior) ou **Bun** para gerenciamento de pacotes e execução da aplicação.
- Instalar o Bun (recomendado para melhor desempenho):

```bash
curl -fsSL https://bun.sh/install | bash
```

*Suportado em macOS, Linux e WSL. Para Windows sem WSL, use Node.js.*

# Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-repositorio/dashboard-gerenciamento-eventos.git
```

2. Instale as dependências:
```bash
bun install
```
ou
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
bun run dev
```
ou
```bash
npm run dev
```

# Uso

- Acesse a aplicação em `http://localhost:8888`.
- Visualize, filtre, crie e edite eventos pelo dashboard.
- As respostas da API são simuladas pelo MirageJS no endpoint `/api/events`.
