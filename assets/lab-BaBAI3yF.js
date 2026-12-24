var e=`import type { FileRejection, FileRejectionReason } from '@tiekit/form/primitives';
import type { UploadHandler } from '@tiekit/form/uploads';
import { negatives, type Negative } from './data';
import { MAX_PRINTS, type Roll, type Stored } from './schema';

const STEPS = 24;

export const bath = { step: 110 };

let serial = 0;

const inline = (art: string): string => \`data:image/svg+xml,\${encodeURIComponent(art)}\`;

const pictureOf = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => resolve(String(reader.result)));
    reader.addEventListener('error', () => reject(new Error(\`\${file.name} could not be read.\`)));
    reader.readAsDataURL(file);
  });

export const negativeFile = (negative: Negative): File =>
  new File([negative.art], \`\${negative.id}.svg\`, { type: 'image/svg+xml' });

export const negativeUrl = (negative: Negative): string => inline(negative.art);

export const samplePrint = (id: string): Stored => {
  const art = negatives.find((entry) => entry.id === id)?.art ?? '';
  return {
    key: \`sample-\${id}\`,
    name: \`\${id}.svg\`,
    size: art.length,
    type: 'image/svg+xml',
    url: inline(art),
  };
};

const REFUSALS: Record<FileRejectionReason, (name: string) => string> = {
  type: (name) => \`\${name} is not a picture.\`,
  size: (name) => \`\${name} is too large for this paper.\`,
  count: (name) => \`The line holds \${MAX_PRINTS} prints. \${name} stays in its sleeve.\`,
};

export const refusal = (rejected: readonly FileRejection[]): string =>
  rejected.map(({ file, reason }) => REFUSALS[reason](file.name)).join(' ');

export const develop: UploadHandler<Stored, { readonly light?: boolean }> = (
  file,
  { signal, onProgress, value },
) =>
  new Promise<Stored>((resolve, reject) => {
    let done = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = (): void => {
      if (signal.aborted) return;
      if (value().light === true) {
        reject(new Error('Fogged: the room light came on.'));
        return;
      }
      done += 1;
      onProgress(done / STEPS);
      if (done < STEPS) {
        timer = setTimeout(tick, bath.step);
        return;
      }
      serial += 1;
      pictureOf(file).then(
        (url) =>
          resolve({
            key: \`print-\${serial}\`,
            name: file.name,
            size: file.size,
            type: file.type,
            url,
          }),
        reject,
      );
    };
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new Error('Pulled out of the bath.'));
    });
    timer = setTimeout(tick, bath.step);
  });

export interface ContactSheet {
  readonly roll: string;
  readonly frames: readonly { readonly url: string; readonly caption: string }[];
  readonly bytes: number;
}

export const contactSheet = (value: Roll): ContactSheet => {
  const frames = value.prints.flatMap((print) =>
    print.sheet instanceof File ? [] : [{ sheet: print.sheet, caption: print.caption }],
  );
  return {
    roll: value.roll,
    frames: frames.map(({ sheet, caption }) => ({ url: sheet.url, caption })),
    bytes: frames.reduce((sum, { sheet }) => sum + sheet.size, 0),
  };
};
`;export{e as default};