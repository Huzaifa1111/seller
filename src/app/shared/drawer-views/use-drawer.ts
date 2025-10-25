'use client';

import { atom, useAtomValue, useSetAtom } from 'jotai';

export type DrawerPlacements = 'left' | 'right' | 'top' | 'bottom';

type DrawerTypes = {
  view: React.ReactNode;
  isOpen: boolean;
  placement?: DrawerPlacements;
  customSize?: string;
  activeDrawer?: string;
};

const drawerAtom = atom<DrawerTypes>({
  isOpen: false,
  view: null,
  placement: 'left',
  customSize: '320px',
  activeDrawer: '',
});

export function useDrawer() {
  const state = useAtomValue(drawerAtom);
  const setState = useSetAtom(drawerAtom);

  const openDrawer = ({
    view,
    placement,
    customSize,
    activeDrawer,
  }: {
    view: React.ReactNode;
    placement: DrawerPlacements;
    customSize?: string;
    activeDrawer?: string;
  }) => {
    setState({
      ...state,
      isOpen: true,
      view,
      placement,
      customSize,
      activeDrawer,
    });
  };

  const closeDrawer = () => {
    setState({
      ...state,
      isOpen: false,
      activeDrawer: '',
    });
  };

  return {
    ...state,
    openDrawer,
    closeDrawer,
  };
}
