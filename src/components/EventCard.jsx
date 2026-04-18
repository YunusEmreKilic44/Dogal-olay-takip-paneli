import React from "react";

const EventCard = ({ event, dispatch }) => {
  const handleOpenModal = () => {
    dispatch({ type: "OPEN_DELETE_MODAL", payload: event });
  };

  return (
    <div className="bg-white flex flex-col items-center rounded-sm shadow-xl uppercase">
      <h3 className="font-bold border-b-1 border-b-gray-300 shadow-sm p-4 mb-2">
        {event.title}
      </h3>
      <div className="border-b-2 w-full border-b-gray-300 p-4 mb-2 shadow-sm">
        <span>{event.category}</span>
        <p>{event.description}</p>
      </div>
      <span className="p-4">{event.date?.split("T")[0]}</span>
      <br />
      <button
        onClick={handleOpenModal}
        className="bg-red-500 w-full rounded text-white py-2 cursor-pointer"
      >
        Sil
      </button>
    </div>
  );
};

export default EventCard;
