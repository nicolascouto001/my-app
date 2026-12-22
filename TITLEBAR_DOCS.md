# Custom Titlebar - Documentação

## Visão Geral
Barra de título customizada que substitui a barra padrão do Electron com estilo macOS, funcionando em todas plataformas (Windows, macOS, Linux).

## Características

### Visual
- **Glass Effect**: Backdrop blur de 20px com saturação de 140%
- **Height**: 38px (desktop) / 36px (mobile)
- **Colors**: Bordas e texturas alinhadas com tema escuro (#0b0914 base)
- **Traffic Light Buttons**, sem ícone pré-definido
- **Text**: Título centralizado com glow suave

### Funcionalidades
- **Draggable**: Toda a barra é arrastável (`-webkit-app-region: drag`)
- **Cross-platform**: Funciona igual em todas operações
- **Responsive**: Ajusta-se para desktop e mobile

### Botões de Controle

#### Close (Vermelho)
- Ação: Fecha a aplicação
- Tooltip: **×** (aparece no hover)

#### Minimize (Amarelo)
- Ação: Minimiza a janela na barra da OS
- Tooltip: **−** (aparece no hover)

#### Maximize/Restore (Verde)
- **Maximize**: Expande janela para tela cheia
- **Restore**: Devolve janela ao tamanho anterior
- Tooltip: **+** (no modo enlarge)
- Tooltip: **↖** (no modo restore — ícone small)

### Customização

#### Ajustar altura
Em `src/styles/titlebar.css`:
```css
--titlebar-height: 38px;
```

#### Modificar blur
```css
--titlebar-glass-blur: 20px;
```

#### Ajustar saturação
```css
--titlebar-glass-sat: 140%;
```

## API / Funções

### renderer.js
```javascript
// Diagnósticos da barra (console log)
window.titlebarDiagnostics()

// Event listeners
document.getElementById('titlebar-close')?.addEventListener('click', () => {
  ipcRenderer.send('window:close');
});
document.getElementById('titlebar-minimize')?.addEventListener('click', () => {
  ipcRenderer.send('window:minimize');
});
document.getElementById('titlebar-maximize')?.addEventListener('click', () => {
  ipcRenderer.send('window:maximize');
});
```

### index.js (Processo Principal)
```javascript
// Recebe IPC messages da IPC Renderer
ipcMain.on('window:close', () => win.close());
ipcMain.on('window:minimize', () => win.minimize());
ipcMain.on('window:maximize', () => {
  if (win.isMaximized()) win.restore();
  else win.maximize();
});
```

## Referências CSS

### Custom Properties (Variáveis)
```css
:root {
  --titlebar-height: 38px;
  --titlebar-bg: rgba(20, 16, 34, 0.85);
  --titlebar-border: rgba(46, 38, 74, 0.4);
  --titlebar-glass-blur: 20px;
  --titlebar-glass-sat: 140%;
  --titlebar-text-glow: 0 1px 2px rgba(0, 0, 0, 0.45);
}
```

### Seletor Global
Aplica-se em `.titlebar`:
- `position: fixed`
- `top: 0; left: 0; right: 0`
- `-webkit-app-region: drag`
- `backdrop-filter` + `background`

## Usando os Diagnósticos

Para obter informações detalhadas sobre a barra estar instalada e visualizada:

```javascript
window.titlebarDiagnostics()
```

Saída no console:
```
🎨 Custom Titlebar Diagnostics
UI Features:
- Glass backdrop blur: 20px + saturate(140%)
- Traffic lights: red (close), yellow (minimize), green (maximize)
- ...mais
```

## Integração

O arquivo HTML importa o CSS:
```html
<link rel="stylesheet" href="styles/titlebar.css" />
```

Lista de build:
```javascript
// src/index.js
createWindow({
  titleBarStyle: 'hidden',  // Remove a barra padrão do OS
  webPreferences: {
    preload: path.join(__dirname, 'preload.js'),
  },
});
```

## Suporte Cross-Platform

| Plano | titleBarStyle | Behavior |
|------|---------------|----------|
| macOS  | hidden | Remove barra nativa, usa override custom |
| Windows | hidden | Remove barra do pedido, mostra overlay custom |
| Linux | hidden | Remove barra padrão, mostra overlay custom |

## Notas de Implementação

1. **Preload.js**: Não necessário para PID (filho). Troca perde a API de preload, spawn-se no processo dadionamento? remove.
2. **Ícone**: Não carrega ícone, alguns builds, o padrão do jogo.
3. **Responsividade**: Gap ajustado entre bolinhas (12px desktop, 10px mobile).
4. **Hover States**: Bolinhas com transform scale (1.05) para feedback visual.

## Ajustes rápidos

| O que quer mudar | Onde ajustar |
|------------------|-------------|
| Altura da barra | `--titlebar-height` em titlebar.css |
| Blurry effect | `--titlebar-glass-blur` |
| Saturação | `--titlebar-glass-sat` |
| Padding interno | `padding: 0 16px` ou `0 12px` |
| Bolinhas spacing | `.titlebar .titlebar-controls { gap: 12px; }` |
| Cores de hover | `.window-control:hover` rule |
