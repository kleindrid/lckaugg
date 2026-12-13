# Pasta de Traduções (`/src/translations`)

Esta pasta centraliza todo o sistema de idiomas da plataforma **A Longa Sombra Sobre Gyeong-gwan** (`EN` / `PT` / `KO`).

## Estrutura

```text
src/translations/
├── types.ts                # Tipos de idioma ('en' | 'pt' | 'ko')
├── LanguageContext.tsx     # Contexto React + persistência em localStorage
├── LanguageSwitcher.tsx    # Botões de troca de idioma (EN | PT | KO)
├── storyLoader.ts          # Carregador de arquivos .txt traduzidos da história
├── translateDom.ts         # Motor de tradução em tempo real da interface e textos
├── index.ts                # Exportações principais
├── ui/
│   ├── pt.ts               # Dicionário de interface em Português (BR)
│   └── ko.ts               # Dicionário de interface em Coreano (KR)
├── chapters/
│   ├── pt.ts               # Títulos, subtítulos, códigos e diálogos-chave em PT
│   └── ko.ts               # Títulos, subtítulos, códigos e diálogos-chave em KO
└── story/
    ├── pt/                 # Espelha a estrutura de src/assets/ em Português
    │   ├── chats/          # Conversas do WhatsApp (.txt)
    │   ├── emails/         # E-mails (.txt)
    │   ├── narrations/     # Narrações (.txt)
    │   ├── recordings/     # Gravações de voz (.txt)
    │   ├── journals/       # Diário (.txt)
    │   ├── news/           # Notícias (.txt)
    │   ├── notes/          # Notas (.txt)
    │   ├── dossiers/       # Dossiês (.txt)
    │   ├── profiles/       # Posts do Instagram e X (.txt)
    │   └── minseok_friends/# Perfis de amigos do Minseok (.txt)
    └── ko/                 # Espelha a estrutura de src/assets/ em Coreano
        └── ...
```

## Como adicionar ou expandir traduções

1. **Interface e textos curtos**: adicione pares `"texto original em inglês": "tradução"` em `ui/pt.ts` ou `ui/ko.ts` (ou em `chapters/pt.ts` / `chapters/ko.ts`).
2. **Arquivos longos da história**: copie qualquer arquivo `.txt` de `src/assets/<categoria>/` para `src/translations/story/pt/<categoria>/` (ou `ko/<categoria>/`) mantendo o **mesmo nome de arquivo e estrutura de campos** (`id:`, `chapter:`, `speaker:`, `text:`, `---`). O carregador da plataforma usa automaticamente o arquivo traduzido quando existir.
3. **Troca de idioma**: os botões **EN / PT / KO** ficam disponíveis na tela de seleção de capítulos e na barra superior durante o jogo. A escolha é salva automaticamente no `localStorage`.
