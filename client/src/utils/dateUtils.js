export const dateFormat = (dateval) => {
  let newDate = new Date(dateval);
  let year = newDate.getFullYear();
  let month = ("0" + newDate.getDate()).slice(-2);
  let day = ("0" + newDate.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
};
