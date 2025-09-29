const API_KEY = "fdd6838c0bcaf0ac08e334da575b64a2";
const BASE_URL = "https://api.themoviedb.org/3";

const getPopularTvList = async () => {
  const getPopularTv = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=en-US&page=1`;

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNDVjZGRmZWVhNjQ0NTkzZTU3M2FkODliNzQyYzU0OSIsIm5iZiI6MTY0Nzc1NzM5My4wOTQsInN1YiI6IjYyMzZjODUxODk0ZWQ2MDAxYzllZDViOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Th-GXhrpU7qTH2n_-VJ7ZX-kDeN6FDZpdDnQ7V_AWLI",
    },
  };

  const response = await fetch(getPopularTv, options).then((res) => res.json());
  console.log("response => ", response);
  return response;
};

function makeTvCard(movie) {
  const cardDiv = document.createElement("div");
  const vote = movie.vote_average;
  const voteAver = vote.toFixed(2);
  cardDiv.className = "card-box";
  cardDiv.innerHTML = `
            <p class="card-score"><i class="fa-solid fa-ranking-star"></i> ${voteAver}</p>
            <img src="https://image.tmdb.org/t/p/w500/${movie.poster_path}"  alt="${movie.title}" />
            <h3 id="card-title" class="card-title">${movie.name}</h3>
            <p id="card-info" class="card-info">${movie.overview}</p>
        `;
  cardDiv.addEventListener("click", () => {
    showTvDetail(movie.id);
  });
  return cardDiv;
}

const makeUI = async () => {
  const data = await getPopularTvList();
  const tvList = data.results;
  const tvContainer = document.querySelector("#card-container");

  tvList.forEach((tvItem) => {
    const card = makeTvCard(tvItem);
    tvContainer.appendChild(card);
  });
};

function searchTv(keyword) {
  fetch(`${BASE_URL}/search/tv?api_key=${API_KEY}&query=${keyword}`)
    .then((res) => res.json())
    .then((data) => {
      const tvList = data.results;
      const tvContainer = document.querySelector("#card-container");
      tvContainer.innerHTML = "";
      tvList.forEach((tvItem) => {
        const card = makeTvCard(tvItem);
        tvContainer.appendChild(card);
      });
    });
}

document.querySelector("#search-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const keyword = document.querySelector("#search-input").value;
  searchTv(keyword);
});

function showTvDetail(tvId) {
  console.log(tvId);
  fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}`)
    .then((res) => res.json())
    .then((data) => {
      const modal = document.createElement("div");
      modal.classList.add("modal");
      modal.innerHTML = `
          <h2>${data.name} </h2>
          <p>${data.overview}</p>
          <div class="modal-button-wrapper">
            <button id="close-button">닫기</button>
            <button id="bookmark-button">북마크</button>
          </div>
        
          
        `;

      document.querySelector(".wrapper").appendChild(modal);

      const closeButton = modal.querySelector("#close-button");
      closeButton.addEventListener("click", () => {
        console.log("aaa");
        document.querySelector(".wrapper").removeChild(modal);
      });

      document
        .querySelector("#bookmark-button")
        .addEventListener("click", (event) => {
          saveBookmark(tvId);
        });
    });
}

function saveBookmark(tvId) {
  let bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  if (!bookmarks.includes(tvId)) {
    bookmarks.push(tvId);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    alert("북마크에 추가되었습니다.");
  }
}

document.querySelector("#bookmark-btn").addEventListener("click", () => {
  const bookmarks = JSON.parse(localStorage.getItem("bookmarks")) || [];
  const tvContainer = document.querySelector("#card-container");
  tvContainer.innerHTML = "";
  bookmarks.forEach((tvId) => {
    fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {
        const card = makeTvCard(data);
        tvContainer.appendChild(card);
      });
  });
});

makeUI();
