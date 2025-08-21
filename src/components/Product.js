import React from "react";

export default function Product(props) {
  return (
    <div className="row mt-3">
      <div className="col-5">
        <h2>
          {props.product.name}{" "}
          <span className="badge text-bg-secondary">Rs {props.product.price}</span>
        </h2>
      </div>
      <div>
        <div className="col-3">
          <div
            className="btn-group"
            role="group"
            aria-label="Basic mixed styles example"
          >
            <button type="button" className="btn btn-danger" onClick={() => props.decrementQuantity(props.i)}>
              -
            </button>
            <button type="button" className="btn btn-warning">
              {props.product.quantity}
            </button>
            <button type="button" className="btn btn-success" onClick={() => props.incrementQuantity(props.i)}>
              +
            </button>
          </div>
        </div>
        <div className="col-2">
            {props.product.quantity * props.product.price}
        </div>
        <div>
            <button className="col-2 btn btn-danger " onClick={() =>props.removeItem(props.i)} > Remove</button>

        </div>
      </div>
    </div>
  );
}
