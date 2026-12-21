var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { assess } from '../../plugins/assess';
import { tieRegistry } from '@tiekit/form-solid';
import { fields as kitFields } from '@tiekit/kit-solid';

export const [springTie, SpringForm, springConfig] = tieRegistry({
  vendors: [valibotVendor()],
  plugins: [
    assess({
      paths: ['answers[].answer'],
      rubric: '1 mark each · pass mark 2 of 3',
    }),
  ],
  fields: {
    text: kitFields.text,
    frame: kitFields.frame,
    group: fieldKind('object', () => import('./row')),
    list: fieldKind('array', () => import('./list')),
    question: fieldKind('number', () => import('./question')),
  },
});
`;export{e as default};