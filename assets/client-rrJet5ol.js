var e=`import { paperBase, SITTING } from './definition';
import { MARKING } from './exam';
import { gradePaper } from './remote';

export const paper = paperBase
  .actions({
    grade: {
      action: async (value, { inject }) => {
        const reply = await gradePaper(inject(SITTING) ?? '', value);
        return reply.ok ? reply.result : { issues: reply.issues };
      },
      clearOnEdit: true,
    },
  })
  .onEdit('answers[].answer', (_edit, { inject }) => inject(MARKING)?.clear())
  .build();
`;export{e as default};