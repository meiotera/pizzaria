import { formatCurrency } from "../../utils/helpers";

import image from "../../img/image.png";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  return (
    <li>
      {/* Se imageUrl funcionar use imageUrl, se não use image*/}
      <img
        src={imageUrl}
        onError={(e) => {
          e.target.src = image;
        }}
        alt={name}
      />

      <div>
        <p>{name}</p>
        <p>{ingredients.join(", ")}</p>
        <div>
          {!soldOut ? <p>{formatCurrency(unitPrice)}</p> : <p>Sold out</p>}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
