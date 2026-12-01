export const splitPadding = () => {
  const addPaddingLeft = () => {
    const element = document.getElementById("paddingLeft");
    const container = document.getElementById("paddingLeftContainer");

    if (element && container) {
      element.style.paddingLeft = `${
        (window.innerWidth - container.offsetWidth) / 2
      }px`;
    }
  };

  const addPaddingRight = () => {
    const element = document.getElementById("paddingRight");
    const container = document.getElementById("paddingRightContainer");

    if (element && container) {
      element.style.paddingRight = `${
        (window.innerWidth - container.offsetWidth) / 2
      }px`;
    }
  };

  addPaddingLeft();
  addPaddingRight();
  window.addEventListener("resize", addPaddingLeft);
  window.addEventListener("resize", addPaddingRight);
};
