import React, { useState } from "react";
import eventInputs, { initialEventFormValues } from "../data/eventInputs";
import EventInput from "./EventInput";

const EventForm = ({ dispatch }) => {
  const [event, setEvent] = useState(initialEventFormValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isFormValid = Object.values(event).every(
      (value) => value.trim() !== "",
    );

    if (!isFormValid) {
      alert("Lütfen tüm verileri eksiksiz doldurun");
      return;
    }

    dispatch({
      type: "ADD_EVENT",
      payload: {
        ...event,
        id: `local-${Date.now()}`,
        isLocal: true,
      },
    });

    setEvent(initialEventFormValues);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      {eventInputs.map((input, index) => (
        <EventInput
          key={index}
          {...input}
          value={event[input.name]}
          handleChange={handleChange}
        />
      ))}
      <button
        type="submit"
        className="self-start bg-blue-400 uppercase text-white p-2 rounded-sm mb-4"
      >
        Oluştur
      </button>
    </form>
  );
};

export default EventForm;
