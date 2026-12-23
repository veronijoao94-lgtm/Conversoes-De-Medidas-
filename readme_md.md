# Conversões De Medidas

Aplicativo web progressivo (PWA) de conversões de medidas industriais e leitura de paquímetro, desenvolvido para uso rápido em usinagem, metrologia e oficina — tanto no computador quanto no celular, com suporte offline.

## Modos de conversão

1. **Milimetro → Polegada** — Converte milímetros (usando vírgula `,`) para polegada milesimal e polegada fração.
2. **Polegada Fração → Milimetro** — Converte frações e polegada inteira + fração (ex.: `1 1/4`) para milímetros e milesimal.
3. **Milesimal → Polegada Fração** — Converte polegada milesimal (usando ponto `.`) para fração e milímetros.
4. **Paquimetro Polegada Fração** — Leitura de Escala Fixa (16 avos) + Nônio (128 avos), com simplificação automática de frações pares.
5. **Paquimetro Milesimal** — Leitura de Escala Fixa (traços) + Nônio (traços) com conversão direta para milesimal e milímetros.

## Recursos

- **Teclado numérico na tela** pensado para o celular (sem abrir o teclado nativo por cima do aplicativo).
- **Suporte ao teclado físico no PC**: digite `0–9`, `/`, `Espaço`, `.` e `,`, use `Backspace` para apagar, `Esc`/`C` para limpar e `Enter`/`=` para calcular e registrar.
- **Histórico de medições por modo**: registra automaticamente ao pressionar `=`, com botão **Limpar** e descarte dos dados ao encerrar a sessão.
- **Cursor visual e simbologia ao lado do campo** (`mm` e `"`) para facilitar a conferência durante a digitação.
- **Funciona offline** após a primeira abertura, graças ao Service Worker (`sw.js`).

## Como instalar como aplicativo

1. Acesse o link do aplicativo publicado no GitHub Pages:
   `https://veronijoao94-lgtm.github.io/Conversos-De-Medidas-/`
2. Escolha a opção de acordo com o seu aparelho:
   - **PC (Chrome / Edge):** clique no ícone de **instalar** na barra de endereços (ou menu `⋮` → *Instalar Conversor Industrial*).
   - **Android (Chrome):** menu `⋮` → *Instalar aplicativo* / *Adicionar à tela inicial*.
   - **iPhone (Safari):** botão *Compartilhar* → *Adicionar à Tela de Início*.

## Estrutura do projeto

- `index.html` — Interface, teclado, lógica de conversão e registro do Service Worker.
- `manifest.json` — Configuração do aplicativo PWA (nome, cores, ícone e modo `standalone`).
- `sw.js` — Cache para uso offline.
- `icon.svg` — Ícone do aplicativo.