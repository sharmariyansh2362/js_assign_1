document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();


  const title = document.querySelector("#task").value;
  const date = document.querySelector('input[type="date"]').value;
  const category = document.querySelector("#category").value;
  const description = document.querySelector("#Descripition").value;

  if (!title || !date || !category || !description) {
    alert("Please fill all fields");
    return;
  }


  const card = document.createElement("div");
  card.innerHTML = `
    <h3>${title}</h3>
    <p>Date: ${date}</p>
    <p>Category: ${category}</p>
    <p>${description}</p>
    <button class="delete-btn">Delete</button>
  `;

 
  document.querySelector("#event-list").append(card);


  e.target.reset();
});
document.querySelector("#event-list").addEventListener("click", function(e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
  }
});
