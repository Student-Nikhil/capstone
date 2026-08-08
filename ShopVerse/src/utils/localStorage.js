export const loadCart = () => {
  try {
    const cart = localStorage.getItem("shopverse-cart");

    if (cart) {
      return JSON.parse(cart);
    }

    return [];
  } catch (error) {
    return [];
  }
};

export const saveCart = (cart) => {
  try {
    localStorage.setItem(
      "shopverse-cart",
      JSON.stringify(cart)
    );
  } catch (error) {
    console.error(error);
  }
};