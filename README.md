# Chamados TI — Sistema Mobile de Registro de Chamados

Trabalho de Conclusão de Curso — ADS · IFPR  
Aplicação mobile para abertura simplificada de chamados de TI em instituições públicas.

## Problema

Servidores públicos sem formação técnica cometem erros frequentes ao preencher chamados no GLPI, resultando em registros incompletos e aumento no tempo de atendimento das equipes de TI.

## Proposta

Aplicativo mobile (Android/iOS) com interface simplificada, linguagem acessível e fluxo guiado para abertura de chamados, integrado a uma API REST.

## Stack

| Camada | Tecnologia |
|---|---|
| Mobile | React Native + Expo |
| Backend | Node.js + Express |
| ORM | Sequelize |
| Banco | MySQL |

## Estrutura do repositório

```
chamados-ti/
├── backend/          # API REST (Node.js + Express + Sequelize)
│   └── src/
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       ├── middlewares/
│       └── config/
├── mobile/           # App React Native (Expo)
│   └── src/
│       ├── screens/
│       ├── components/
│       ├── services/
│       └── navigation/
└── docs/             # Diagramas e documentação técnica
```

## Como rodar

### Backend
```bash
cd backend
npm install
cp .env.example .env   # preencher variáveis
npm run dev
```

### Mobile
```bash
cd mobile
npm install
npx expo start
```

## Autor

Desenvolvido como TCC do curso de Análise e Desenvolvimento de Sistemas — IFPR.
