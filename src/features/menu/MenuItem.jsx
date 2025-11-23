import { formatCurrency } from '../../utils/helpers';

import image from '../../img/image.png';

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  return (
    <li className="m-4 w-72 rounded-md p-2 outline outline-yellow-500">
      {/* Se imageUrl funcionar use imageUrl, se não use image*/}
      <img
        className="mb-4"
        src={imageUrl}
        onError={(e) => {
          e.target.src = image;
        }}
        alt={name}
      />

      <div className="">
        <p className="col-span-2 text-xl font-semibold">{name}</p>
        <p>{ingredients.join(', ')}</p>
        <div className="">
          {!soldOut ? <p>{formatCurrency(unitPrice)}</p> : <p>Sold out</p>}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
