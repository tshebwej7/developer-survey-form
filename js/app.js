const surveyForm = document.getElementById("survey-form");

surveyForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const name = document.getElementById("name").value;

  alert(`Thank you for your submission, ${name}!`);

  surveyForm.reset();

});