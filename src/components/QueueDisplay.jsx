import React, { useState } from "react";

const QueueDisplay = ({ queue, onUpdateStatus, onRemove }) => {
  const getstatusColor = (status) => {
    switch (status) {
      case "Waiting":
        return "text-yellow-500";
      case "Serving":
        return "text-blue-500";
      case "Completed":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-start gap-5 rounded-lg bg-gray-100 p-5 shadow-md">
      <h2 className="font-bold text text-blue-500">Current Queue</h2>
      {queue.length === 0 ? (
        <p className="text-gray-500 m-0">No Customers Data</p>
      ) : (
        <div>
          {queue.map((customer) => (
            <>
              <div
                key={customer.id}
                className="flex w-100 items-center gap-4 border bg-gray-600 rounded p-2 mb-3"
              >
                <div className="flex flex-col items-start gap-1">
                  <p className="font-bold">{customer.name}</p>
                  <p>{customer.service}</p>
                  <span className={`${getstatusColor(customer.status)}`}>
                    {customer.status}
                  </span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  {customer.status === "Waiting" && (
                    <button
                      onClick={() => onUpdateStatus(customer.id, "Serving")}
                      className="bg-blue-600 text-white px-4 py-2 rounded min-w-20 text-center"
                    >
                      Serve
                    </button>
                  )}
                  {customer.status === "Serving" && (
                    <button
                      onClick={() => onUpdateStatus(customer.id, "Completed")}
                      className="bg-green-600 text-white px-4 py-2 rounded min-w-20 text-center"
                    >
                      Complete
                    </button>
                  )}
                  <button
                    onClick={() => onRemove(customer.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded min-w-20 text-center"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </>
          ))}
        </div>
      )}
    </div>
  );
};

export default QueueDisplay;
