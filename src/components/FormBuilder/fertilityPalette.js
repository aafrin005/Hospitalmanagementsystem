export const fertilityPalette = [
  {
    type: "section",
    title: "Female Information",
    fields: [
      { type: "number", label: "Height" },
      { type: "number", label: "Weight" },
      { type: "text", label: "BMI" },
      { type: "text", label: "BP" },
      { type: "number", label: "PR" }
    ]
  },
  {
    type: "section",
    title: "Menstrual History",
    fields: [
      { type: "date", label: "LMP" },
      { type: "number", label: "Cycle Length" },
      { type: "dropdown", label: "Cycle Pattern" }
    ]
  },
  {
    type: "table",
    title: "Obstetric History",
    columns: [
      "Outcome",
      "Mode of Conception",
      "Weeks",
      "Delivery",
      "Baby Outcome",
      "Complications"
    ]
  },
  {
    type: "section",
    title: "Male Information",
    fields: [
      { type: "number", label: "Height" },
      { type: "number", label: "Weight" },
      { type: "text", label: "BP" }
    ]
  }
];
