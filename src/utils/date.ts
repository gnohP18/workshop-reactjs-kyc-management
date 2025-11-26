export const formatDate = (dateString: string) => {
  console.log(dateString);

  if (!dateString) return "";

  const [year, month, day] = dateString.split("-");

  const paddedMonth = month.padStart(2, "0");
  const paddedDay = day.padStart(2, "0");

  return `${year}-${paddedMonth}-${paddedDay}`;
};

export const calculateAge = (isoDate: string) => {
  if (!isoDate) return 0;

  const [y, m, d] = isoDate.split("-").map(Number);
  const today = new Date();

  let age = today.getFullYear() - y;

  const monthDiff = today.getMonth() - (m - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
    age--;
  }
  return age;
};

// Trả về yyyy-MM-dd cho mọi dạng ngày thường gặp
export const normalizeToISODate = (dateString?: string | null) => {
  if (!dateString) return "";

  // Case 1: yyyy-MM-dd (đúng nhưng có thể thiếu padding)
  if (dateString.includes("-")) {
    const [y, m, d] = dateString.split("-");
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  // Case 2: yyyy/dd/mm   (API dạng "1996/30/05")
  if (dateString.includes("/")) {
    const [y, d, m] = dateString.split("/");
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  // Case 3: dd/mm/yyyy
  if (dateString.includes(".")) {
    const [d, m, y] = dateString.split(".");
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
  }

  return "";
};


