var e=`import { fieldKind } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { tieRegistry } from '@tiekit/form-solid';
import { fields as kitFields } from '@tiekit/kit-solid';

export const [surveyTie, SurveyForm, surveyConfig] = tieRegistry({
  vendors: [valibotVendor()],
  fields: {
    text: kitFields.text,
    frame: kitFields.frame,
    list: fieldKind('array', () => import('./list')),
    question: fieldKind('string', () => import('./question')),
  },
});
`;export{e as default};