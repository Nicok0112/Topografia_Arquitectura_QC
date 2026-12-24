import { lazy, Suspense, useEffect, useRef, useState, type ComponentProps } from 'react';
import { MODEL_IDS, Visor3D } from './Visor3D';
import { chip, extensionOf, FORMATS } from './visorComun';

// three.js solo se monta cuando hay un modelo que mostrar
const ModeloReal = lazy(() => import('./ModeloReal').then((m) => ({ default: m.ModeloReal })));

type Props = ComponentProps<typeof Visor3D> & {
  // URL del archivo capturado en Sanity para cada tipología (opcional)
  modelUrls?: Partial<Record<ComponentProps<typeof Visor3D>['model'], string>>;
};

export function VisorConCarga({ modelUrls, ...props }: Props) {
  const { model, onModelChange, names, details, coordinates } = props;
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<{ url: string; name: string } | null>(null);
  const [error, setError] = useState('');

  // Libera el archivo anterior de la memoria
  useEffect(() => () => void (file && URL.revokeObjectURL(file.url)), [file]);

  const open = (picked?: File) => {
    if (!picked) return;
    if (!FORMATS.includes(extensionOf(picked.name))) {
      setError('Formato no compatible. Usa GLB, STL u OBJ.');
      return;
    }
    setError('');
    setFile({ url: URL.createObjectURL(picked), name: picked.name });
  };

  const remote = modelUrls?.[model];
  const source = file
    ? { url: file.url, name: file.name, ext: extensionOf(file.name) }
    : remote
      ? { url: remote, name: names[model], ext: extensionOf(remote) }
      : null;

  return (
    <div
      className="bg-light-primary text-light-on-primary"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        open(e.dataTransfer.files[0]);
      }}
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-lg flex flex-wrap items-center gap-gutter-sm">
        <button type="button" className={chip(false)} onClick={() => inputRef.current?.click()}>
          Cargar modelo
        </button>
        {file && (
          <button type="button" className={chip(false)} onClick={() => setFile(null)}>
            Quitar archivo
          </button>
        )}
        <span role="status" className="font-body text-body-sm text-light-on-primary/70">
          {error || 'GLB, STL u OBJ. También puedes arrastrarlo aquí.'}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={FORMATS.map((f) => `.${f}`).join(',')}
          className="hidden"
          onChange={(e) => {
            open(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      {source ? (
        <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex gap-gutter-sm overflow-x-auto py-gutter-xs" aria-label="Tipología">
            {MODEL_IDS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={!file && model === id}
                className={chip(!file && model === id)}
                onClick={() => {
                  setFile(null);
                  onModelChange(id);
                }}
              >
                {names[id]}
              </button>
            ))}
          </div>
          <Suspense fallback={<p role="status">Cargando visor…</p>}>
            <ModeloReal key={source.url} {...source} />
          </Suspense>
          {!file && (
            <dl className="flex flex-wrap gap-gutter-lg">
              {details.filter((row) => row.value).map((row) => (
                <div key={row.label}>
                  <dt className="font-body text-body-sm text-light-on-primary/70">{row.label}</dt>
                  <dd className="font-label text-label-lg">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {!file && coordinates && <p className="font-mono text-mono-sm text-light-on-primary/70">{coordinates}</p>}
        </section>
      ) : (
        <Visor3D {...props} />
      )}
    </div>
  );
}