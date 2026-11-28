const formatDate = (date) => {
  if (!date) return "";

  const validDate = new Date(date);

  if (isNaN(validDate.getTime())) return "";

  return validDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default formatDate;