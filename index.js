// Run this after page loads
window.addEventListener("DOMContentLoaded", () => {
  axios
    .get("https://crudcrud.com/api/ef55963ac9d9451b8c25035e4136e309/Product")
    .then((response) => {
      response.data.forEach((pro) => {
        displayProductOnScreen(pro);
      });
    })
    .catch((error) => console.log(error));
});

function handleFormSubmit(event) {
  event.preventDefault();
  const proDetails = {
    sellingprice: event.target.sellingprice.value,
    product: event.target.product.value,
    categorySelect: event.target.categorySelect.value,
  };

  axios
    .post("https://crudcrud.com/api/ef55963ac9d9451b8c25035e4136e309/Product", proDetails)
    .then((response) => displayProductOnScreen(response.data))
    .catch((error) => console.log(error));

  // clear inputs
  event.target.reset();
}

function displayProductOnScreen(proDetails) {
  const li = document.createElement("li");
  li.innerHTML = `${proDetails.sellingprice} - ${proDetails.product} - ${proDetails.categorySelect} `;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete order";
  li.appendChild(deleteBtn);

  const ul = document.querySelectorAll("ul");

  if (proDetails.categorySelect === "electronics") {
    ul[0].appendChild(li);
  } else if (proDetails.categorySelect === "food") {
    ul[1].appendChild(li);
  } else {
    ul[2].appendChild(li);
  }

  // delete from backend also
  deleteBtn.addEventListener("click", function () {
    axios
      .delete(`https://crudcrud.com/api/ef55963ac9d9451b8c25035e4136e309/Product/${proDetails._id}`)
      .then(() => li.remove())
      .catch((error) => console.log(error));
  });
}
