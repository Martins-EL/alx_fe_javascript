const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    category: "inspiration",
  },
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    category: "humor",
  },
  {
    text: "The biggest risk is not taking any risk...",
    category: "wisdom",
  },
];

function showRandomQuote() {
  console.log(quotes)
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  document.getElementById("quote-text").innerHTML = `${randomQuote.text}`;
  document.getElementById(
    "quote-category"
  ).innerHTML = `"${randomQuote.category}"`;
}

// document.getElementById("newQuote").addEventListener("click",showRandomQuote);
function createAddQuoteForm() {
  let dynamicFormContainer = document.querySelector(
    ".dynamicFormContainer"
  );
  const formheading = document.createElement("h2");
  formheading.textContent = "Add new Quote";
  dynamicFormContainer.appendChild(formheading);

  const addNewQuoteTextInput = document.createElement("input");
  addNewQuoteTextInput.id = "AddNewQuote";
  addNewQuoteTextInput.type = "text";
  addNewQuoteTextInput.placeholder = "Add new Quote";
  dynamicFormContainer.appendChild(addNewQuoteTextInput);

  const addNewQuoteCategoryInput = document.createElement("input");
  addNewQuoteCategoryInput.id = "AddNewQuoteCategory";
  addNewQuoteCategoryInput.type = "text";
  addNewQuoteCategoryInput.placeholder = "Add Category";
  dynamicFormContainer.appendChild(addNewQuoteCategoryInput);
  
  const addQuoteButton = document.createElement("Button");
  addQuoteButton.Id = "QuoteButton";
  addQuoteButton.textContent = "Add Quote";
  dynamicFormContainer.appendChild(addQuoteButton);
  addQuoteButton.addEventListener("click",function(){
    let textValue=addNewQuoteTextInput.value
    let categoryValue=addNewQuoteCategoryInput.value
    console.log(textValue)
    console.log(categoryValue)
    quotes.push({text:textValue,category:categoryValue})
  })
}
createAddQuoteForm();

