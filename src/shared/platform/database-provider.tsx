import { useState, type ReactNode } from 'react';

import { EmptyState } from '@/shared/ui/empty-state';
import { Screen } from '@/shared/ui/screen';

import type { Database } from './database';
import { openDatabase } from './open-database';
import { DatabaseContext } from './stored';

const text = {
  title: 'No se pudieron abrir tus datos',
  detail:
    'Siguen en el teléfono: no se ha borrado nada. Si vuelve a pasar, busca una versión más nueva de la app.',
  retry: 'Reintentar',
};

interface Props {
  children: ReactNode;
  /** Tests open their own. */
  open?: () => Database;
}

/** Opens the database for the views inside. If it cannot, it says so instead of showing them. */
export function DatabaseProvider({ children, open = openDatabase }: Props) {
  const attempt = () => {
    try {
      return open();
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  const [db, setDb] = useState(attempt);

  if (!db) {
    return (
      <Screen>
        <EmptyState
          title={text.title}
          detail={text.detail}
          action={text.retry}
          onAction={() => setDb(attempt())}
        />
      </Screen>
    );
  }
  return <DatabaseContext value={db}>{children}</DatabaseContext>;
}
