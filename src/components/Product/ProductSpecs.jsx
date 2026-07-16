import React from 'react';

const ProductSpecs = ({ specifications }) => {
  if (!specifications || Object.keys(specifications).length === 0) {
    return null;
  }

  return (
    <div className="border-t pt-8">
      <h3 className="text-xl font-semibold mb-4">Specifications</h3>
      <div className="bg-gray-50 rounded-lg overflow-hidden">
        <table className="w-full">
          <tbody>
            {Object.entries(specifications).map(([key, value], index) => (
              <tr
                key={key}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-6 py-3 font-medium text-gray-700 capitalize">
                  {key.replace(/_/g, ' ')}
                </td>
                <td className="px-6 py-3 text-gray-900">
                  {Array.isArray(value) ? value.join(', ') : String(value)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductSpecs;