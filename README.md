# Videxor V2.9

Downloader de vídeos gratuito com interface gráfica para Windows, desenvolvido por **Lumexor** em **Rust** e baseado no [yt-dlp](https://github.com/yt-dlp/yt-dlp).

Baixe, converta e processe vídeos, áudios, miniaturas, legendas e frames do YouTube, Twitch, TikTok e outras plataformas compatíveis.

A versão 2.9 foi reescrita em Rust, utilizando a biblioteca egui para a interface gráfica, com foco em desempenho, estabilidade, eficiência e integração com inteligência artificial.

## Desempenho

Resultados obtidos durante os testes de desenvolvimento do Videxor V2.9:

| Tamanho do vídeo | Tempo de download |
|---|---:|
| 207 MB | 5 segundos |
| 3,87 GB | 1 minuto e 51 segundos |
| Aproximadamente 25,9 GB — 4K HDR 60 FPS | 5 minutos e 19 segundos |

- Velocidade média estimada de até 696 Mbps no melhor teste apresentado.
- Possibilidade de baixar 1 GB em aproximadamente 15 segundos, dependendo da conexão e do servidor de origem.
- Tempo de abertura de aproximadamente 0,25 segundo.
- Consumo de memória de aproximadamente 180 MB em repouso e 195 MB durante downloads, considerando o processo principal.

Os resultados podem variar conforme a conexão com a internet, o hardware, a plataforma e o processamento necessário.

## Download e instalação

Acesse as [**Releases oficiais**](https://github.com/lucas117kk-debug/videxor-releases/releases) e baixe a versão mais recente para Windows.

O instalador da V2.9 possui aproximadamente **24,5 MB**.

O Videxor utiliza ferramentas externas para oferecer compatibilidade com diversas plataformas e formatos:

- **yt-dlp:** extração de informações e download de mídias.
- **FFmpeg e FFprobe:** conversão, processamento e análise de mídias.
- **Deno:** execução de JavaScript necessário para determinadas operações do yt-dlp.

## Funcionalidades

- Download de vídeos com áudio.
- Download somente de vídeo.
- Download somente de áudio.
- Download de miniaturas.
- Extração de frames.
- Download de legendas.
- Seleção de resolução e formato.
- Seleção do idioma do áudio, incluindo faixas dubladas, quando disponíveis.
- Seleção do idioma das legendas.
- Aumento e redução de resolução (upscale e downscale).
- Fila de downloads com progresso, pausa, retomada e cancelamento.
- Seleção de trechos de vídeos e lives.
- Compressão de vídeos para Discord.
- Separação de voz e música por inteligência artificial.
- Integração com assistentes de IA por meio de um servidor MCP.
- Suporte a cookies do navegador para conteúdo autorizado que exige autenticação, quando compatível.
- Quatro temas e três layouts de interface.
- Interface disponível em dez idiomas.

## Integração com inteligência artificial — MCP

O Videxor V2.9 possui um servidor integrado baseado no **Model Context Protocol (MCP)**, permitindo que assistentes de inteligência artificial compatíveis interajam diretamente com o programa.

A integração permite:

- Solicitar downloads utilizando linguagem natural.
- Acompanhar o progresso dos downloads.
- Cancelar downloads.
- Utilizar o servidor MCP mesmo com a interface gráfica do Videxor fechada.
- Conectar ferramentas compatíveis, como Claude e Codex.

Para ativar a integração:

1. Abra as configurações do Videxor.
2. Ative a opção **Ativar servidor MCP**.
3. Utilize a opção **Copiar comando do Codex** ou **Copiar configuração JSON**.
4. Configure seu assistente de IA compatível com MCP.

O servidor MCP utiliza aproximadamente 4 MB de memória RAM em repouso, conforme as medições de desenvolvimento.

## Resoluções suportadas

| Resolução | Qualidade |
|---|---|
| 144p | Baixa |
| 240p | Baixa |
| 360p | Padrão |
| 480p | SD |
| 576p | SD |
| 720p | HD |
| 1080p | Full HD |
| 1440p | QHD |
| 2160p | 4K UHD |

O Videxor também permite aumentar ou reduzir a resolução de vídeos por meio de processamento. O upscale não garante a recuperação dos detalhes de uma gravação originalmente produzida em resolução superior.

## Formatos suportados

| Vídeo | Áudio |
|---|---|
| MP4 | MP3 |
| MKV | M4A |
| WebM | WAV |
| AVI | Opus |
| MOV | FLAC |
| FLV | AAC |
| | Vorbis |

## Plataformas compatíveis

Graças à integração com o yt-dlp, o Videxor pode acessar conteúdos de diversas plataformas, incluindo:

- YouTube
- Twitch
- TikTok
- Instagram
- Facebook
- X (Twitter)
- Vimeo
- Dailymotion
- Reddit
- Bilibili
- Rumble
- SoundCloud
- Outras plataformas suportadas pelo yt-dlp.

Consulte a [lista de sites compatíveis com o yt-dlp](https://github.com/yt-dlp/yt-dlp/blob/master/supportedsites.md).

O funcionamento depende das limitações de cada plataforma. Nem todos os sites, conteúdos e formatos foram testados individualmente no Videxor.

## Corte de vídeos e lives

Escolha o modo de saída, marque **Aplicar corte** e clique em **Selecionar trecho...**. No player, marque o início e o fim e confirme em **Usar este trecho**.

| Plataforma | Prévia de corte |
|---|---|
| YouTube | Prévia por streaming de vídeos e lives, quando disponível. |
| Twitch | Prévia por streaming de vídeos e utilização do histórico disponível das gravações de lives. |
| TikTok | Prévia utilizando uma cópia temporária em resolução menor. |
| Outras plataformas | Disponibilidade dependente da compatibilidade com o seletor de trechos. |

A qualidade da prévia é independente da resolução escolhida para o download.

O acesso a trechos anteriores de transmissões ao vivo depende do histórico disponibilizado pela plataforma.

## Compressão para Discord

Reduza o tamanho dos vídeos utilizando limites predefinidos:

| Predefinição | Tamanho máximo desejado |
|---|---:|
| Discord Free | 20 MB |
| Discord Basic | 50 MB |
| Discord Nitro | 500 MB |

Esses valores correspondem às predefinições de compressão disponíveis no Videxor.

## Separação de voz e música por IA

O Videxor permite separar a voz e a música de arquivos de mídia utilizando inteligência artificial.

Os componentes necessários são opcionais e podem exigir espaço adicional de armazenamento e recursos de processamento.

## Personalização

### Temas

- Escuro
- Claro
- Cyberpunk
- Frutiger Aero

### Layouts

- Clássico
- Compacto
- Agrupado

### Idiomas

- Português
- Inglês
- Espanhol
- Francês
- Alemão
- Italiano
- Japonês
- Russo
- Chinês
- Árabe

## Especificações técnicas

| Característica | Informação |
|---|---|
| Versão | 2.9.0 |
| Linguagem principal | Rust |
| Interface gráfica | egui |
| Sistema operacional | Windows 10 e 11 de 64 bits |
| Tamanho do instalador | 24,5 MB |
| Tamanho do aplicativo instalado | Aproximadamente 39,6 MB |
| Tempo de abertura | Aproximadamente 0,25 s |
| Memória em repouso | Aproximadamente 180 MB |
| Memória durante downloads | Aproximadamente 195 MB |
| Memória do servidor MCP em repouso | Aproximadamente 4 MB |
| Preço | Gratuito |

Os valores de memória referem-se aos processos medidos durante o desenvolvimento e não incluem necessariamente todos os processos externos.

### Dependências externas

| Componente | Tamanho aproximado |
|---|---:|
| Videxor | 39,6 MB |
| FFmpeg | 346 MB |
| Deno | 101 MB |
| yt-dlp | 24 MB |
| **Total estimado** | **510,6 MB** |

O espaço total pode aumentar conforme as versões das dependências, arquivos adicionais, cache e modelos opcionais de inteligência artificial.

## Como usar

1. Cole o link e clique em **Buscar**.
2. Escolha a resolução, o formato, o idioma e o modo de download.
3. Caso deseje baixar um trecho, marque **Aplicar corte**.
4. Ative a compressão para Discord ou a separação de voz e música, se necessário.
5. Clique em **Adicionar à fila** e acompanhe o progresso.

Para baixar legendas, escolha um idioma disponível e clique em **Baixar legenda**.

## Novidades da V2.9

- Reescrita do aplicativo principal em Rust.
- Interface gráfica desenvolvida com egui.
- Servidor MCP integrado para controle por inteligência artificial.
- Possibilidade de utilizar o MCP com a interface gráfica fechada.
- Otimizações de desempenho e inicialização.
- Melhorias na estabilidade e no gerenciamento de downloads.
- Instalador de aproximadamente 24,5 MB.
- Revisão e testes dos componentes do programa.

## História

O Videxor foi criado em 2025 por Lumexor para ajudar na criação de vídeos de IA. Com o fim desse formato de conteúdo, o projeto mudou de direção.

A partir do Videxor 2.0, o objetivo passou a ser oferecer um programa gratuito para baixar e converter vídeos com uma interface simples.

Com a chegada da V2.9, o projeto passou por uma reescrita em Rust, iniciando uma nova etapa com foco em desempenho, eficiência e integração com inteligência artificial.

## Requisitos

- Windows 10 ou 11 de 64 bits.
- Conexão com a internet.
- Espaço livre para o programa, dependências, downloads e arquivos temporários.
- Componentes adicionais para os recursos opcionais de inteligência artificial.

## Aviso legal

O Videxor é uma ferramenta destinada ao download e processamento de conteúdos que o usuário tem autorização para acessar e baixar.

- Respeite os direitos autorais e os termos de serviço das plataformas.
- Utilize o programa somente para conteúdos próprios, de domínio público, licenciados ou devidamente autorizados.
- O projeto não possui afiliação, patrocínio ou endosso do YouTube, Google, Twitch, TikTok ou das demais plataformas compatíveis.
- O desenvolvedor não se responsabiliza pelo uso indevido da ferramenta.

## Suporte

Encontrou algum problema ou possui uma sugestão?

Abra uma [issue no GitHub](https://github.com/lucas117kk-debug/videxor-releases/issues), informando a versão do programa, a plataforma utilizada e os passos para reproduzir o problema.

---

**Videxor V2.9 — Velocidade, simplicidade e inteligência.**

Desenvolvido em Rust.

Criado por **Lumexor**.
