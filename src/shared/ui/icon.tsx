import CalendarDays from 'lucide-react-native/icons/calendar-days';
import Check from 'lucide-react-native/icons/check';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import ChevronUp from 'lucide-react-native/icons/chevron-up';
import ClipboardList from 'lucide-react-native/icons/clipboard-list';
import Delete from 'lucide-react-native/icons/delete';
import Download from 'lucide-react-native/icons/download';
import Dumbbell from 'lucide-react-native/icons/dumbbell';
import House from 'lucide-react-native/icons/house';
import Pencil from 'lucide-react-native/icons/pencil';
import Plus from 'lucide-react-native/icons/plus';
import Search from 'lucide-react-native/icons/search';
import Settings from 'lucide-react-native/icons/settings';
import Trash from 'lucide-react-native/icons/trash-2';
import Trophy from 'lucide-react-native/icons/trophy';
import TriangleAlert from 'lucide-react-native/icons/triangle-alert';
import Upload from 'lucide-react-native/icons/upload';

import type { ColorName } from '@/shared/theme/tokens';
import { useTheme } from '@/shared/theme/use-theme';

// One import per icon: importing from the package itself bundles all of them.
const icons = {
  alert: TriangleAlert,
  back: ChevronLeft,
  calendar: CalendarDays,
  check: Check,
  delete: Delete,
  down: ChevronDown,
  dumbbell: Dumbbell,
  edit: Pencil,
  export: Upload,
  home: House,
  import: Download,
  next: ChevronRight,
  plus: Plus,
  routines: ClipboardList,
  search: Search,
  settings: Settings,
  trash: Trash,
  trophy: Trophy,
  up: ChevronUp,
};

export type IconName = keyof typeof icons;

interface Props {
  name: IconName;
  color?: ColorName;
  /** Width and height in dp. */
  size?: number;
}

/** Decorative icon. The control that holds it gives the accessible name. */
export function Icon({ name, color = 'ink', size = 24 }: Props) {
  const { colors } = useTheme();
  const Drawing = icons[name];
  return <Drawing color={colors[color]} size={size} strokeWidth={2} />;
}
