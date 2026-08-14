export function formatDate(date: string, includeRelative = false) {
  const currentDate = new Date();

  if (!date.includes("T")) {
    date = `${date}T00:00:00`;
  }

  const targetDate = new Date(date);
  const timeDifference = currentDate.getTime() - targetDate.getTime();
  const daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
  const hoursAgo = Math.floor(timeDifference / (1000 * 60 * 60));
  const minutesAgo = Math.floor(timeDifference / (1000 * 60));

  let formattedDate = "";

  if (daysAgo >= 365) {
    const years = Math.floor(daysAgo / 365);
    formattedDate = `il y a ${years} ${years > 1 ? "ans" : "an"}`;
  } else if (daysAgo >= 30) {
    const months = Math.floor(daysAgo / 30);
    formattedDate = `il y a ${months} mois`;
  } else if (daysAgo > 0) {
    formattedDate = `il y a ${daysAgo} j`;
  } else if (hoursAgo > 0) {
    formattedDate = `il y a ${hoursAgo} h`;
  } else if (minutesAgo > 0) {
    formattedDate = `il y a ${minutesAgo} min`;
  } else {
    formattedDate = "à l'instant";
  }

  const fullDate = targetDate.toLocaleDateString("fr-FR", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (!includeRelative) {
    return fullDate;
  }

  return `${fullDate} (${formattedDate})`;
}
