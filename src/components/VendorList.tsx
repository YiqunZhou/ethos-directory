import React from 'react';
import { Vendor } from '../types';

interface VendorListProps {
  vendors: Vendor[];
  onSelectVendor: (vendor: Vendor) => void;
  selectedVendorId?: string;
}

export const VendorList: React.FC<VendorListProps> = ({
  vendors,
  onSelectVendor,
  selectedVendorId,
}) => {
  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full border-collapse">
        <thead className="hidden">
          <tr>
            <th>Name</th>
            <th>Location</th>
            <th>Material</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor) => (
            <tr
              key={vendor.id}
              onClick={() => onSelectVendor(vendor)}
              className={`border-b border-black cursor-pointer transition-colors hover:bg-gray-50 ${
                selectedVendorId === vendor.id ? 'bg-gray-100' : ''
              }`}
            >
              <td className="py-4 px-6 text-lg font-medium w-1/2">{vendor.name}</td>
              <td className="py-4 px-6 text-sm text-gray-600">{vendor.location}</td>
              <td className="py-4 px-6 text-sm text-gray-600">{vendor.material}</td>
              <td className="py-4 px-6 text-sm text-gray-600 text-right">{vendor.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
