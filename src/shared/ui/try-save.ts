import { Alert } from 'react-native';

const text = {
  title: 'No se pudo guardar',
  detail: 'No ha cambiado nada. Comprueba que el teléfono tiene espacio libre y prueba otra vez.',
  ok: 'Entendido',
};

/** Runs a change of the saved data. Returns `false` if it fails: the view has to say so. */
export function attempt(change: () => void): boolean {
  try {
    change();
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

/** Like `attempt`, but a dialog tells the user. */
export function trySave(change: () => void): boolean {
  const saved = attempt(change);
  if (!saved) Alert.alert(text.title, text.detail, [{ text: text.ok }]);
  return saved;
}
