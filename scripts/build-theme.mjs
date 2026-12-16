import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const palette = JSON.parse(readFileSync(new URL('palette.json', root), 'utf8'));
const check = process.argv.includes('--check');

const files = [
  {
    template: 'theme-source/pixseed-color-theme.json',
    output: 'themes/pixseed-color-theme.json',
  },
  {
    template: 'theme-source/markdown-preview.css.template',
    output: 'styles/markdown-preview.css',
    lowercaseColors: true,
  },
];

const generatedFiles = files.map(({ template, output, lowercaseColors }) => {
  const source = readFileSync(new URL(template, root), 'utf8');
  const content = source.replace(/\{\{([^{}]*)\}\}/g, (_, reference) => {
    const token = reference.trim();
    if (!Object.hasOwn(palette, token)) {
      throw new Error(`${template} : token inconnu « ${token} ».`);
    }

    const color = palette[token];
    if (typeof color !== 'string' || !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(color)) {
      throw new Error(`palette.json : couleur non valide pour « ${token} ».`);
    }
    return lowercaseColors ? color.toLowerCase() : color;
  });

  if (output.endsWith('.json')) {
    JSON.parse(content);
  }
  return { output, content };
});

for (const { output, content } of generatedFiles) {
  const path = new URL(output, root);
  if (check) {
    if (readFileSync(path, 'utf8') !== content) {
      throw new Error(`${output} doit être régénéré avec npm run build:theme.`);
    }
  } else {
    writeFileSync(path, content);
  }
}
