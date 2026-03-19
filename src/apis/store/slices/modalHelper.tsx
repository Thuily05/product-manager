import store from "..";
import { add, clear, remove } from "./modalSlice";

type ModalOptions = {
  afterClosed?: () => void;
  className?: string;
  zIndex?: number;
  title?: React.ReactNode;
  width?: number | string;
  centered?: boolean;
  closable?: boolean;
  subtractHeight?: number;
  destroyOnClose?: boolean;
};

type ICommonModalProps = {
  content: React.ReactNode;
  options?: ModalOptions;
};

const removeModal = () => store.dispatch(remove());

const clearModal = () => store.dispatch(clear());

const openModal = (props: ICommonModalProps) => {
  const { modal } = store.getState();

  store.dispatch(add({ ...props, modalId: modal.modalList.length }));
};

export { clearModal, openModal, removeModal };
