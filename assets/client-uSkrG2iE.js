var e=`import { ROUND, vaultBase } from './definition';
import { turnTumbler } from './remote';

export const vaultForm = vaultBase
  .actions({
    unlock: async (value, { inject }) => {
      const reply = await turnTumbler(inject(ROUND) ?? '', value.answer);
      return reply.ok ? reply.result : { issues: reply.issues };
    },
  })
  .build();
`;export{e as default};