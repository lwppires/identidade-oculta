# Caderno de investigação

Ficha individual em React, TypeScript, Vite e Tailwind CSS.

## Executar
```sh
npm install
npm run dev
```

## Build
```sh
npm run build
```

A mesma URL pode ser aberta por qualquer jogador. Cada navegador mantém sua própria ficha em localStorage: X para eliminado, ? para dúvida e ✓ para certeza. Cada pista permite uma única marcação; tocar novamente na marcação escolhida remove-a. O botão Limpar ficha apaga todas as marcações após confirmação. Não há backend, conta de jogador ou sincronização entre dispositivos.

As categorias e a lógica de marcação estão em `src/domain`, a persistência e o estado em `src/hooks`, e a visualização em `src/components`.
