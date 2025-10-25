'use client';

import { atom, useAtomValue, useSetAtom } from 'jotai';

type ModalTypes = {
  view: React.ReactNode;
  isOpen: boolean;
  disabledOutsideClick?: boolean;
  customSize?: string;
};

const modalAtom = atom<ModalTypes>({
  isOpen: false,
  view: null,
  customSize: '320px',
  disabledOutsideClick: false,
});

export function useModal() {
  const state = useAtomValue(modalAtom);
  const setState = useSetAtom(modalAtom);

  const openModal = ({
    view,
    customSize,
    disabledOutsideClick,
  }: {
    view: React.ReactNode;
    customSize?: string;
    disabledOutsideClick?: boolean;
  }) => {
    setState({
      ...state,
      isOpen: true,
      view,
      customSize,
      disabledOutsideClick,
    });
  };

  const closeModal: any = () => {
    setState({
      ...state,
      isOpen: false,
    });
  };

  // handle to close modal the one on which we have disabled the outside click.
  const closeOutsideModal: any = () => {
    setState({
      ...state,
      isOpen: false,
      disabledOutsideClick: false,
    });
  };

  return {
    ...state,
    openModal,
    closeModal,
    closeOutsideModal,
  };
}
