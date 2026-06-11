##  Sobre o Projeto

O **Diário de Bordo** é um Progressive Web App (PWA) minimalista e responsivo, projetado para funcionar como um caderno de registros digital e resiliente. O objetivo principal da aplicação é permitir que o usuário documente suas atividades diárias, notas de estudo ou relatórios de rotina de forma rápida, organizada e segura.


### Pilares Técnicos Implementados
Para atender aos rigorosos critérios de um PWA moderno, o projeto foi estruturado sobre três pilares fundamentais:

1. **Funcionamento Offline Inteligente:** Utilizando a estratégia de cache *Cache First* no Service Worker, os arquivos estruturais do app (`index.html`, `style.css` e `script.js`) ficam armazenados no dispositivo. Isso permite que o diário abra instantaneamente e funcione mesmo sem nenhuma conexão com a internet.
2. **Persistência de Dados Local:** Os registros de bordo não dependem de um banco de dados externo. Eles são salvos diretamente no navegador do usuário via API `localStorage` em formato JSON, garantindo que suas anotações permaneçam salvas mesmo após fechar o navegador ou reiniciar o aparelho.
3. **Instalabilidade Nativa:** Através da captura imediata do evento `beforeinstallprompt` no JavaScript, o aplicativo oferece um botão customizado no cabeçalho. Ao clicar, o usuário pode instalar o Diário de Bordo diretamente na Área de Trabalho (Desktop) ou na Tela Inicial (Mobile), transformando a página web em um app nativo, com tela de carregamento (*Splash Screen*) e ícone próprio.