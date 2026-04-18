import React from "react";
import EventCard from "./EventCard";
import EventModal from "./EventModal";

const EventList = ({ state, dispatch }) => {
  const categories = ["all", ...new Set(state.events.map((e) => e.category))];
  const normalizedSearchTerm = state.searchTerm.trim().toLowerCase();
  const filteredEvents = state.events.filter((event) => {
    const matchesCategory =
      state.selectedCategory === "all" ||
      state.selectedCategory === "" ||
      event.category === state.selectedCategory;

    const matchesSearch =
      normalizedSearchTerm === "" ||
      event.title.toLowerCase().includes(normalizedSearchTerm);

    return matchesCategory && matchesSearch;
  });

  const filterByCategories = (category) => {
    if (category === "all" || category === "ALL") {
      dispatch({ type: "SET_CATEGORY", payload: "" });
      return;
    }

    dispatch({ type: "SET_CATEGORY", payload: category });
  };

  const handleSearchChange = (e) => {
    dispatch({ type: "SET_SEARCH_TERM", payload: e.target.value });
  };

  const handleCloseModal = () => {
    dispatch({ type: "CLOSE_DELETE_MODAL" });
  };

  const handleDeleteEvent = () => {
    dispatch({ type: "DELETE_EVENT" });
  };

  return (
    <div>
      {state.isLoading && state.events.length === 0 && <p>Yukleniyor...</p>}
      {state.error && <p>{state.error}</p>}
      <input
        type="text"
        value={state.searchTerm}
        onChange={handleSearchChange}
        placeholder="Event ara..."
        className="mb-4 w-full rounded border border-gray-300 bg-white p-3 outline-none"
      />
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          className="cursor-pointer bg-orange-500 rounded-sm p-2 mr-8 uppercase text-white"
          onClick={() => filterByCategories(category)}
        >
          {category}
        </button>
      ))}
      <div className="grid grid-cols-3 p-4 gap-x-4 gap-y-12 text-center">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} dispatch={dispatch} />
        ))}
      </div>
      {filteredEvents.length === 0 && (
        <p className="p-4 text-center">Aramaniza uygun event bulunamadi.</p>
      )}

      {state.isDeleteModalOpen && state.selectedEvent && (
        <EventModal
          title={state.selectedEvent.title}
          description="Bu eventi silmek istediginizden emin misiniz?"
          onCloseModal={handleCloseModal}
          onConfirm={handleDeleteEvent}
        />
      )}
    </div>
  );
};

export default EventList;
