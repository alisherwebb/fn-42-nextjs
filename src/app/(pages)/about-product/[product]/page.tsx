import { type Product } from "@/src/model/interfaces";
import { FaStar } from "react-icons/fa6";

async function getData(id: string): Promise<Product> {
  const response = await fetch("https://dummyjson.com/products/" + id);
  const data = await response.json();
  return data;
}

const AboutProduct = async ({
  params,
}: {
  params: Promise<{ product: string }>;
}) => {
  const productId = (await params).product;
  const data = await getData(productId);

  return (
    <div className="max-w-md mx-auto mt-10 border rounded-lg shadow-md bg-gray-50 border-gray-200 overflow-hidden">
      <div className="overflow-hidden">
        <img
          src={data.thumbnail}
          alt={data.title}
          className="w-full h-64 object-cover transform transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h2 className="text-2xl font-semibold mb-2">{data.title}</h2>
        <p className="text-gray-600 mb-2">{data.description}</p>
        <p className="text-gray-900 font-bold text-lg mb-1">${data.price}</p>
        <div className="flex items-center gap-2 text-yellow-500">
          <span><FaStar/></span>
        <p className="text-yellow-500"> {data.rating}</p>
        </div>
      </div>
    </div>
  );
};

export default AboutProduct;
