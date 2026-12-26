import { useState } from 'react';

import { pressKey, type NumberFormat, type NumberKey } from '@/shared/lib/number-entry';

/** Several values typed with one number pad, as text. */
export function useNumberEntry<Field extends string>(
  initial: Record<Field, string>,
  first: Field,
  formats: Record<Field, NumberFormat>,
) {
  const [values, setValues] = useState(initial);
  const [active, setActive] = useState(first);
  /** The first key after opening a field replaces its value. */
  const [untouched, setUntouched] = useState(true);

  const open = (field: Field) => {
    setActive(field);
    setUntouched(true);
  };
  const press = (key: NumberKey) => {
    const now = untouched ? '' : values[active];
    setValues({ ...values, [active]: pressKey(now, key, formats[active]) });
    setUntouched(false);
  };
  return { values, active, open, press };
}
