import React, { useState } from "react";
import { IoMdPersonAdd } from "react-icons/io";

function QueueForm({ onAdd }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    //validate input and call onAdd with the new customer data
    if (!name.trim() || !service.trim()) return;
    onAdd({ name, service });
    // Clear the form fields after successful submission
    setName("");
    setService("");
  };

  return (
    <div className="flex h-full flex-col items-center justify-around gap-5 rounded-lg border border-gray-50 bg-white p-5 shadow-md w-full">
      <form onSubmit={handleSubmit}>
        <h2 className="font-bold text text-blue-500">Add to Queue</h2>
        <input
          type="text"
          placeholder="Customer Name"
          className="border p-1 rounded mt-2 mb-2 w-content"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />{" "}
        <br />
        <div>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="border p-1 rounded mt-2 mb-2 w-full "
          >
            <option value="">Select a Service</option>
            <option value="Consultation">Consultation</option>
            <option value="Payment">Payment</option>
            <option value="Support">Support</option>
          </select>
        </div>
        <div>
          <button
            className="bg-blue-500 text-white p-1 w-full rounded hover:bg-blue-600 mt-2 flex items-center justify-center gap-2"
            type="submit"
          >
            <IoMdPersonAdd /> Add Customer
          </button>
        </div>
      </form>
    </div>
  );
}

export default QueueForm;
