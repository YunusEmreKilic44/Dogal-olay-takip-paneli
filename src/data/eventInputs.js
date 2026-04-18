export const eventInputs = [
  {
    label: "Olay Basligi",
    type: "text",
    placeholder: "Ornek: Orman Yangini",
    name: "title",
  },
  {
    label: "Kategori",
    type: "text",
    placeholder: "Ornek: Wildfires",
    name: "category",
  },
  {
    label: "Tarih",
    type: "date",
    placeholder: "",
    name: "date",
  },
  {
    label: "Aciklama",
    type: "text",
    placeholder: "Kisa bir aciklama girin",
    name: "description",
  },
];

export const initialEventFormValues = {
  title: "",
  category: "",
  date: "",
  description: "",
};

export default eventInputs;
