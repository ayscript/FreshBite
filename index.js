const container = document.getElementById("menu-container")

const menuItems = [
    {
        menuName: "Nigerian Jollof",
        description: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui magnameaque enim ratione officiis placeat incidunt corrupti, libero nostrumsapiente quasi fuga possimus unde totam beatae sunt labore quas ut?",
        imgSrc: "/images/rice-img.jpeg"
    },
    {
        menuName: "Ghana Jollof",
        description: "Delicious jollof rice from Accra Ghana",
        imgSrc: "/images/rice-img.jpeg"
    },
    {
        menuName: "Pounded Yam",
        description: "Good and delicious pounded yam",
        imgSrc: "/images/rice-img.jpeg"
    }
]

menuItems.map(function(item){
    container.innerHTML +=  `
    <div class="container">
      <img src=${item.imgSrc} />
      <div>
        <h3>${item.menuName}</h3>
        <p>
          ${item.description}
        </p>
        <div class="btn-container">
          <div class="counter">
            <button>-</button>
            <span>0</span>
            <button>+</button>
          </div>
          <button class="btn">Add To Cart</button>
        </div>
      </div>
    </div>
`
})