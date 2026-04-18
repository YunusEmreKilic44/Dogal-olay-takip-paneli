import React, { useEffect, useReducer } from "react";
import EventForm from "./EventForm";
import EventList from "./EventList";
import { eventReducer, initialState } from "./eventReducer";

const EventPage = () => {
  const [state, dispatch] = useReducer(eventReducer, initialState);

  useEffect(() => {
    const controller = new AbortController();

    dispatch({ type: "FETCH_START" });

    fetch("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=1000", {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        const formattedEvents = data.events.map((event) => ({
          id: event.id,
          title: event.title,
          category: event.categories[0]?.title || "Bilinmiyor",
          date: event.geometry[0]?.date || "Tarih bilgisi yok",
          description: event.description || "Açıklama bulunmuyor",
        }));

        dispatch({ type: "FETCH_SUCCESS", payload: formattedEvents });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          dispatch({ type: "FETCH_ERROR", payload: "Veriler alınamadı" });
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto bg-gray-300">
      <h1 className="text-2xl">Doğa Olayları Takip Paneli</h1>
      <EventForm dispatch={dispatch} />
      <EventList state={state} dispatch={dispatch} />
    </div>
  );
};

export default EventPage;
