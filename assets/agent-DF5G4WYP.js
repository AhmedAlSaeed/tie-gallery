var e=`import { token } from '@tiekit/form/registry';
import type { TieFormReader } from '@tiekit/form-solid';
import type { Form } from '@tiekit/form';
import { asTool, type ToolReply } from '@tiekit/form/agent';
import {
  bindRulesJson,
  RulesJsonError,
  toRulesJson,
  type RulesJson,
} from '@tiekit/form/rules-json';
import type { order } from '../Checkout';

type Order = typeof order;

export const CHECKOUT = token<TieFormReader<Order>>('checkout');

export const ASSISTANT_PATCH = {
  qty: 4,
  name: 'Noor Haddad',
  email: 'noor@example.com',
  city: 'Zürich',
  shipping: 'express',
} as const;

export const LOCKED_RULE = 'states[2]';

export const assistantFill = (form: Form<Order>): Promise<ToolReply> =>
  asTool(form, {
    name: 'fill_checkout',
    description: 'Fill the checkout form from the shopper message.',
  }).execute(ASSISTANT_PATCH);

export const rulesDocument = (definition: Order): RulesJson => toRulesJson(definition);

export type RulesEdit = 'none' | 'retarget-locked' | 'missing-path';

const EDIT_TARGET: Readonly<Record<RulesEdit, string | undefined>> = {
  none: undefined,
  'retarget-locked': 'qty',
  'missing-path': 'nowhere',
};

export const editRules = (document: RulesJson, edit: RulesEdit): RulesJson => {
  const target = EDIT_TARGET[edit];
  if (target === undefined) return document;
  const id = edit === 'retarget-locked' ? LOCKED_RULE : 'states[0]';
  return {
    ...document,
    scopes: Object.fromEntries(
      Object.entries(document.scopes).map(([path, scope]) => [
        path,
        {
          ...scope,
          rules: scope.rules.map((rule) => (rule.id === id ? { ...rule, target } : rule)),
        },
      ]),
    ),
  };
};

export type Rebind =
  | { readonly ok: true; readonly roundTrips: boolean }
  | {
      readonly ok: false;
      readonly code: string;
      readonly ids: readonly string[];
      readonly message: string;
    };

export const rebind = (definition: Order, document: RulesJson): Rebind => {
  try {
    const bound = bindRulesJson(definition, document);
    return {
      ok: true,
      roundTrips: JSON.stringify(toRulesJson(bound)) === JSON.stringify(document),
    };
  } catch (error) {
    if (error instanceof RulesJsonError) {
      return { ok: false, code: error.code, ids: error.ids, message: error.message };
    }
    throw error;
  }
};
`;export{e as default};