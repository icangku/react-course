import { OrderProductDetails } from "./OrderProductdetails";

export function OrderDetails({order, loadCart}) {
  return (
    <div className="order-details-grid">
      {order.products.map((orderProduct) => {
        return (
          <OrderProductDetails key={orderProduct.product.id} orderProduct={orderProduct} order={order} loadCart={loadCart}/>
        );
      })}
    </div>
  );
}
