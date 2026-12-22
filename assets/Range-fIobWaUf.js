var e=`/** @jsxImportSource @solidjs/web */
import { createPrimitive } from '@tiekit/form-solid';
import { defineField, type FieldOf } from '@tiekit/form-solid/define-field';
import { slider } from '@tiekit/form/primitives';
type Range = {
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
};
export default defineField((f: FieldOf<number, Range>) => {
  const api = createPrimitive(slider, f);
  return (
    <span style={{ display: 'flex', 'align-items': 'center', gap: '12px' }}>
      <input
        style={{ 'min-width': '0', flex: '1', 'accent-color': 'var(--primary)' }}
        disabled={f.control.disabled || f.control.readOnly}
        id={f.control.id}
        name={f.control.name}
        type="range"
        min={api.min()}
        max={api.max()}
        step={api.step()}
        value={Number(api.value() ?? api.min())}
        aria-invalid={f.control['aria-invalid'] === 'true' ? 'true' : undefined}
        aria-describedby={f.control['aria-describedby']}
        onInput={(event) => api.set(Number(event.currentTarget.value))}
        onBlur={() => f.markTouched()}
      />
      <b aria-hidden="true" style={{ 'font-variant-numeric': 'tabular-nums' }}>
        {Number(api.value() ?? api.min())}
      </b>
    </span>
  );
});
`;export{e as default};