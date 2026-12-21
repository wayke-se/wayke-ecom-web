import { WAYKE_ECOM_MODAL_ID } from '../App';

/** Scroll the modal's content back to the top. */
export const scrollTop = () => {
  const scrollArea = document.getElementById(`${WAYKE_ECOM_MODAL_ID}-scroll`);
  if (scrollArea) {
    scrollArea.scrollTop = 0;
  }
};
