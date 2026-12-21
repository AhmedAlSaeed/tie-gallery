var e=`import { paperBase, SITTING } from './definition';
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
  .build();
`;export{e as default};