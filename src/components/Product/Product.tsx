import { type Product } from "@/src/model/interfaces";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";

interface Props {
  product: Product;
}

const Product = ({ product }: Props) => {
  const shortDescription =
    product.description.length > 50
      ? product.description.slice(0, 50) + "..."
      : product.description;
  return (
    <Link href={`/about-product/${product.id}`}>
      <li className="w-full h-full border bg-gray-50 border-gray-200 rounded-lg shadow-sm p-4">
        <div className="overflow-hidden rounded-lg">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover transform transition-transform duration-300 hover:scale-105"
          />
        </div>
        <h2 className="text-lg font-semibold mt-2">{product.title}</h2>
        <p className="text-gray-600 text-sm">{shortDescription}</p>
        <p className="mt-2 font-bold">${product.price}</p>
        <div className="flex items-center gap-2 text-yellow-500">
          <span>
            <FaStar />
          </span>
          <p className="mt-1 text-yellow-500">{product.rating}</p>
        </div>
      </li>
    </Link>
  );
};

export default Product;
