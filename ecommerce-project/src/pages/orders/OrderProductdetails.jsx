import axios from "axios";
import dayjs from "dayjs";
import { Fragment } from "react";

export function OrderProductDetails({orderProduct, order, loadCart}) {
  const addToCart = async() => {
    await axios.post("/api/cart-items", {
      productId : orderProduct.product.id,
      quantity : 1
    })
    await loadCart()
  }

  return (
    <Fragment>
      <div className="product-image-container">
        <img src={orderProduct.product.image} />
      </div>

      <div className="product-details">
        <div className="product-name">{orderProduct.product.name}</div>
        <div className="product-delivery-date">
          Arriving on:{" "}
          {dayjs(orderProduct.estimateDeliveryTimeMs).format("MMMM, dddd D")}
        </div>
        <div className="product-quantity">
          Quantity: {orderProduct.quantity}
        </div>
        <button className="buy-again-button button-primary">
          <img className="buy-again-icon" src="images/icons/buy-again.png" />
          <span className="buy-again-message" onClick={addToCart}>
            Add to Cart
          </span>
        </button>
      </div>

      <div className="product-actions">
        <a href={`/tracking/${order.id}/${orderProduct.product.id}`}>
          <button className="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    </Fragment>
  );
}
