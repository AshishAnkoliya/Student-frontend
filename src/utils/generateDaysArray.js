// utils/generateDaysArray.js
export function generateDaysArray(startDate, duration = 30) {
  const days = [];

  for (let i = 0; i < duration; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(currentDate.getDate() + i);

    days.push({
      dayNumber: i + 1,
      date: currentDate.toISOString(),
      status: "Pending",
      notes: "",
      proofUrl: "",
    });
  }

  return days;
}
