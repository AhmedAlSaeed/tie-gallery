var e=`import { fieldKind, type HandlerContext } from '@tiekit/form';
import { valibotVendor } from '@tiekit/form/valibot';
import { assess } from '../../plugins/assess';
import { tieRegistry } from '@tiekit/form-solid/registry';
import { fields as kitFields } from '@tiekit/kit-solid/fields';

const flip = ({ getValue, setValue, markTouched }: HandlerContext): void => {
  setValue(getValue() !== true);
  markTouched();
};

export const [tie, RobotForm] = tieRegistry({
  wrap: 'frame',
  handlers: { flip },
  fields: {
    ...kitFields,
    frame: async () => ({ default: (await import('./fields')).RobotGateFrame }),
    inline: async () => ({ default: (await import('./fields')).RobotSwitchFrame }),
    select: fieldKind('string', async () => ({ default: (await import('./fields')).RobotGate })),
    toggle: fieldKind('boolean', async () => ({
      default: (await import('./fields')).RobotSwitch,
    })),
  },
  vendors: [valibotVendor()],
  plugins: [
    assess({
      paths: ['gate'],
      rubric: 'Start at 300 · wrong gate −15 · hint −10',
    }),
  ],
});
`;export{e as default};