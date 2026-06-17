
const dateHeaders = document.querySelectorAll(".Dates");
const today = new Date();

const dateOptions = { weekday: 'short', day: 'numeric', month: 'short' };

dateHeaders.forEach((element, index) => {
  const futureDate = new Date();
  futureDate.setDate(today.getDate() + index);
  
  element.textContent = futureDate.toLocaleDateString('en-GB', dateOptions);
});
