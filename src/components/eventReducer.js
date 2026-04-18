export const initialState = {
  events: [],
  isLoading: false,
  error: null,
  searchTerm: "",
  selectedCategory: "all",
  isDeleteModalOpen: false,
  selectedEvent: null,
};

export const eventReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, isLoading: true, error: null };

    case "FETCH_SUCCESS":
      return {
        ...state,
        isLoading: false,
        error: null,
        events: [
          ...state.events.filter((event) => event.isLocal),
          ...action.payload,
        ],
      };

    case "FETCH_ERROR":
      return { ...state, isLoading: false, error: action.payload };

    case "ADD_EVENT":
      return { ...state, events: [action.payload, ...state.events] };

    case "OPEN_DELETE_MODAL":
      return {
        ...state,
        isDeleteModalOpen: true,
        selectedEvent: action.payload,
      };

    case "CLOSE_DELETE_MODAL":
      return { ...state, isDeleteModalOpen: false, selectedEvent: null };

    case "DELETE_EVENT":
      return {
        ...state,
        events: state.events.filter((e) => e.id !== state.selectedEvent.id),
        isDeleteModalOpen: false,
        selectedEvent: null,
      };

    case "SET_SEARCH_TERM":
      return { ...state, searchTerm: action.payload };

    case "SET_CATEGORY":
      return { ...state, selectedCategory: action.payload };

    default:
      return state;
  }
};
