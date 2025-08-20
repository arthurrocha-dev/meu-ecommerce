async function pegarPosts() {
  const listaPosts = document.getElementById("lista-posts");
  const resposta = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await resposta.json();
  console.log(data);

  data.forEach((element) => {
    listaPosts.innerHTML += `
      <div class="card" style="width: 18rem;">
        <div class="card-body">
        <h5 class="card-title">${element.title}</h5>
        <p class="card-text">${element.body}</p>
        </div>
      </div>
    `;
  });
}

pegarPosts();
