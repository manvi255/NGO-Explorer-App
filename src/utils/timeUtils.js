export const generateRandomTimes = () => {
  const times = [];
  const now = new Date();

  for (let i = 1; i <= 5; i++) {
    const future = new Date(now.getTime() + i * 10 * 60000);
    times.push(future.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }

  return times;
};


export const timeToMinutes = (timeStr) => {
  const [time, period] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
};