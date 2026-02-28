//Counter
const minusBtn = document.getElementById("decreaseQty");
const plusBtn = document.getElementById("increaseQty");
const resetBtn = document.getElementById("reset");
const counter = document.getElementById("counter");

let quantity = 0;

minusBtn.addEventListener("click", function () {
  if (quantity > 0) {
    quantity--;
  }
  counter.textContent = quantity;
});
plusBtn.addEventListener("click", function () {
  quantity++;
  counter.textContent = quantity;
});
resetBtn.addEventListener("click", function () {
  quantity = 0;
  counter.textContent = quantity;
});

//users section
const btn = document.getElementById("usersBtn");
const outputUsers = document.getElementById("output");

btn.addEventListener("click", async function () {
  console.log("link is active");
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  console.log(data);

  const display = data
    .map((user) => {
      console.log(user);
      return ` 
    <div class=''>
    <h3 class=''>Name: ${user.name}</h3>
    <p class=''>Email: ${user.email}
    <p class=''>Phone: ${user.phone}</p>
    <p class=''>Company: ${user.company} <p>
 </div> 
 `;
    })
    .join("");
  outputUsers.innerHTML = display;
});
