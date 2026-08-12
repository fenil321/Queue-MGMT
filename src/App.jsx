import React from "react";
import { useState } from "react";
import QueueForm from "./components/QueueForm";
import QueueDisplay from "./components/QueueDisplay";

const App = () => {
  const [queue, setQueue] = useState([]);
  const addToQueue = (customer) => {
    //add data to the queue
    setQueue([...queue, { ...customer, id: Date.now(), status: "Waiting" }]);
  };

  const updateStatus = (id, newStatus) => {
    //update data in the queue
    setQueue(
      queue.map((customer) =>
        customer.id === id ? { ...customer, status: newStatus } : customer,
      ),
    );
  };

  const removeFromQueue = (id) => {
    //remove data from the queue
    setQueue(queue.filter((customer) => customer.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center text-center text-gray-800 font-sans mt-10 px-4">
      <header>
        <h1 className="font-bold text-3xl text-blue-600">Queue Management</h1>
        <p>Welcome to the Queue Management System</p>
      </header>
      <main className="mt-10 flex w-full max-w-6xl flex-col gap-5 lg:flex-row lg:items-stretch">
        <div className="w-full lg:w-1/2">
          <QueueForm onAdd={addToQueue} />
        </div>
        <div className="w-full lg:w-1/2">
          <QueueDisplay
            queue={queue}
            onUpdateStatus={updateStatus}
            onRemove={removeFromQueue}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
