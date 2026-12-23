export const FORMATS = ['glb', 'gltf', 'stl', 'obj'];
export const extensionOf = (name: string) => name.split(/[?#]/)[0].split('.').pop()?.toLowerCase() ?? '';

export const chip = (on: boolean) =>
  `rounded border px-gutter-md py-gutter-xs font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container ${
    on
      ? 'border-light-on-primary bg-light-on-primary text-light-primary'
      : 'border-light-on-primary/25 text-light-on-primary hover:border-light-on-primary'
  }`;