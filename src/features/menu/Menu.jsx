import { useLoaderData } from 'react-router-dom';
import { getMenu } from '../../services/apiRestaurant';
import MenuItem from './MenuItem';

function Menu() {
  // useLoaderData: função do react-router-dom que retorna os dados do loader
  const menu = useLoaderData();
  // console.log(menu);
  return (
    <ul className="flex flex-wrap justify-around">
      {menu.map((pizza) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export async function loader() {
  const menu = await getMenu();
  return menu;
}

export default Menu;
