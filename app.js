const btnSearch = document.getElementById("btnSearch");
const inputSearch = document.getElementById("inputSearch");
const mainContainer = document.getElementById("mainContainer");

const searchPokemon = async () => {
  // Si el campo está vacío, mostrar la notificación toast
  if (inputSearch.value === "") {
    const toastLiveExample = document.getElementById("liveToast");
    const toastBootstrap =
      bootstrap.Toast.getOrCreateInstance(toastLiveExample);
    toastBootstrap.show();
    return;
  }

  const response = await fetch(
    "https://pokeapi.co/api/v2/pokemon/" + inputSearch.value,
  );
  // Verificar si la respuesta es exitosa
  if (!response.ok) {
    mainContainer.innerHTML = "<h3>Pokemon no encontrado</h3>";
    return;
  }

  const data = await response.json();

  mainContainer.innerHTML = "";

  // Obtener los tipos de pokemos a un string separado por comas
  let types = "";
  data.types.forEach((typeInfo) => {
    types += typeInfo.type.name + ", ";
  });

  const card = document.createElement("div");
  card.classList.add("col-md-4");
  card.innerHTML = `
        <div class="card" style="width: 18rem">
          <img src="${data.sprites.front_default}" class="card-img-top" alt="${data.name}" />
          <div class="card-body">
            <h5 class="card-title">${data.name}</h5>
          </div>
          <ul class="list-group list-group-flush">
            <li class="list-group-item">Altura: ${data.height}</li>
            <li class="list-group-item">Peso: ${data.weight}</li>
            <li class="list-group-item">Tipo(s): ${types}</li>
          </ul>
        </div>
    `;
  mainContainer.appendChild(card);
};

btnSearch.addEventListener("click", searchPokemon);
