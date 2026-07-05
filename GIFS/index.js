let GIFS = {
  apikey: "wqCjY1ZQ3k5ITasBAXUqWU0RSZ9pvfCu",
 

  fetchGIF: function(searchTerm) {
    console.log(searchTerm)
    const url = `https://api.giphy.com/v1/gifs/search?api_key=${this.apikey}&q=${searchTerm}&limit=25&rating=g`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
           console.log(data);
           this.displayData(data);
        });
  },
    
displayData: function(data){
  const container=document.getElementById("gif-container")
  data.data.forEach(item =>{
    const image=document.createElement("img")
    image.src=item.images.original.url
    container.appendChild(image)
  })
}    
};
const searchButton=document.getElementById("search-btn")
 searchButton.addEventListener("click", function() {
  const searchInput=document.getElementById("search-input")
  GIFS.fetchGIF(searchInput.value)
})
    