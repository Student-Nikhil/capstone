import { useSelector } from "react-redux";

import Container from "../../components/common/Container";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";

const Cart = () => {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="min-h-screen bg-slate-50 pt-36 pb-20">
      <Container>
        <div className="mb-12">
          <h1 className="text-4xl font-bold">
            Shopping Cart
          </h1>

          <p className="mt-3 text-slate-500">
            Review your selected products.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white py-24 text-center shadow-sm">
            <h2 className="text-3xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-4 text-slate-500">
              Add products to continue shopping.
            </p>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}
            </div>

            <CartSummary
              totalItems={totalQuantity}
              totalPrice={totalPrice}
            />
          </div>
        )}
      </Container>
    </section>
  );
};

export default Cart;