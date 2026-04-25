import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Our Products 🛍️
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* Product 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/product1.jpg"
            alt="Product 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Product One</h2>
          <p className="text-gray-500">$20</p>
        </div>

        {/* Product 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/product2.jpg"
            alt="Product 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Product Two</h2>
          <p className="text-gray-500">$30</p>
        </div>

        {/* Product 3 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/product3.jpg"
            alt="Product 3"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Product Three</h2>
          <p className="text-gray-500">$40</p>
        </div>

      </div>

    </div>
  );
}