import React from "react";
// import {Tabs} from "./ui/Tabs"; // optional custom Tabs component if you want

const DocumentPreview: React.FC = () => {
  return (
    <div className="flex gap-6">
      {/* Left side - Uploaded document */}
      <div className="flex-1 border border-blue-400 bg-gray-100 flex items-center justify-center h-[80vh] rounded-lg">
        <span className="text-gray-700 font-medium">Uploaded Document</span>
      </div>

      {/* Right side - Analysis */}
      <div className="w-1/3 border rounded-lg shadow bg-white p-4">
        <div className="flex gap-2 mb-3">
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm font-medium">
            Summary
          </button>
          <button className="px-3 py-1 rounded bg-blue-600 text-white text-sm font-medium">
            Key Points
          </button>
          <button className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm font-medium">
            Risk Assessment
          </button>
        </div>

        <div className="text-sm text-gray-800 space-y-2 h-[60vh] overflow-y-auto">
          <p>
            This agreement lets the tenant rent Apartment 3B at 45 Lakeview Road
            for 12 months starting 1 August 2025. Rent is AUD 1,800 per month,
            due on the 1st of each month. A refundable security bond of AUD
            1,800 is required.
          </p>
          <p>
            Either party may end the lease with 30 days’ written notice after
            the first 12 months.
          </p>
          <p>
            The landlord handles structural repairs; the tenant must keep the
            property clean and report damages promptly.
          </p>
          <p>
            Pets are allowed with written approval and an additional AUD 200
            deposit.
          </p>
          <p>Late payments may incur a AUD 50 fee.</p>
        </div>

        {/* Input box */}
        <div className="mt-3 border-t pt-2">
          <input
            type="text"
            placeholder="Ask something..."
            className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring focus:border-blue-400"
          />
        </div>
      </div>
    </div>
  );
};

export default DocumentPreview;
