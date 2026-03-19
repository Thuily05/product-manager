import { CloseOutlined } from "@ant-design/icons";
import { Modal } from "antd";
import { memo } from "react";
import { useSelector } from "react-redux";

import "./index.scss";
import type { AppStore } from "../apis/store";
import { useResize } from "../hooks";
import { clearModal, removeModal } from "../apis/store/slices/modalHelper";
import { handleChangeHref } from "../utils/handleChangeHref";

const ModalPortal = memo(() => {
  const isOpenModal = true;

  const modalList = useSelector((state: AppStore) => state.modal.modalList);
  const { screenHeight, screenWidth } = useResize();

  const handleCancel = (afterClosed: (() => void) | undefined) => () => {
    afterClosed?.();
    removeModal();
  };
  handleChangeHref(clearModal);

  return modalList.map((modal, index) => {
    const zIndexModal = modal.options?.zIndex ?? 1001;
    return (
      <Modal
        footer={null}
        forceRender
        key={index}
        open={isOpenModal}
        className={`modal-portal ${modal.options?.className}`}
        styles={{
          body: {
            height: modal.options?.subtractHeight
              ? screenHeight - modal.options.subtractHeight
              : undefined,
          },
        }}
        style={{
          // eslint-disable-next-line
          ["--modal-width" as any]:
            typeof modal.options?.width === "number"
              ? `${modal.options.width}px`
              : modal.options?.width,
        }}
        zIndex={zIndexModal + index}
        centered={screenWidth > 1280}
        onCancel={handleCancel(modal.options?.afterClosed)}
        width={modal.options?.width}
        closable={false}
        maskClosable={false}
        destroyOnClose={!!modal.options?.destroyOnClose}
        title={
          <div
            className={`title-wrap__modal-portal ${!modal.options?.title && "no-title"}`}
          >
            <div className="title__modal-portal">{modal.options?.title}</div>
            <CloseOutlined onClick={handleCancel(modal.options?.afterClosed)} />
          </div>
        }
      >
        {modal.content}
      </Modal>
    );
  });
});

export default ModalPortal;
