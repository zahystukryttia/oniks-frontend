import type { ComponentType } from 'react';

import HeightIcon from '@/components/icons/HeightIcon';
import PlacementIcon from '@/components/icons/PlacementIcon';
import ScopeIcon from '@/components/icons/ScopeIcon';
import WallsIcon from '@/components/icons/WallsIcon';
import type { TComparisonSpecIconKey } from '@/models/shared.model';

const ICON_MAP: Record<TComparisonSpecIconKey, ComponentType> = {
  height: HeightIcon,
  walls: WallsIcon,
  placement: PlacementIcon,
  scope: ScopeIcon,
};

type TComparisonSpecIconProps = {
  iconKey: TComparisonSpecIconKey;
};

const ComparisonSpecIcon = ({ iconKey }: TComparisonSpecIconProps) => {
  const Icon = ICON_MAP[iconKey];
  return <Icon />;
};

export default ComparisonSpecIcon;
