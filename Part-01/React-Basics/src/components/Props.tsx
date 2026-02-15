/*
  What is Props?
  Props (Properties) are read-only data passed
  from parent components to child components
*/

type CardPropsTypes = {
  title: string;
  description: string;
  price: number;
  quantity: number;
  isAvailable: boolean;
};

const CardProps = ({
  title,
  description,
  price,
  quantity,
  isAvailable,
}: CardPropsTypes) => {
  return (
    <div className="max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow transition hover:shadow-sm">
      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

      {/* Price & Quantity */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-lg font-semibold text-gray-900">${price}</p>

        <p className="text-sm text-gray-500">
          Qty: <span className="font-medium text-gray-800">{quantity}</span>
        </p>
      </div>

      {/* Availability Badge */}
      <span
        className={`inline-block rounded-full px-4 py-1 text-sm font-medium
          ${
            isAvailable
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
      >
        {isAvailable ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
};

export default CardProps;
