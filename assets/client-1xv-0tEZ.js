var e=`import { robotBase, SESSION } from './definition';
import { installGate } from './remote';

export const robotForm = robotBase
  .actions({
    install: async (value, { inject }) => {
      const reply = await installGate(inject(SESSION) ?? '', {
        gate: value.gate,
        inputA: value.inputA === true,
        inputB: value.inputB === true,
      });
      return reply.ok ? reply.result : { issues: reply.issues };
    },
  })
  .build();
`;export{e as default};