const createProduct = async () => {
  const form = document.querySelector("#create-form");

  try {
    const formData = new FormData(form);

    const response = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failet to create product", response.status);
    }
    const data = await response.json();
    window.location.href = "../../index.html";
  } catch (err) {
    console.error(err);
  }
};

document.querySelector('#create-form').addEventListener("submit", (event) => {
  event.preventDefault();
  createProduct();
})