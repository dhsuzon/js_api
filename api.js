
     const loadData = () =>{
        fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(json => allData(json))
     }
    
     const dipc = document.querySelector("body .div");
     dipc.innerHTML=""

     const allData =(posts)=>{
       posts.forEach(post => {
        console.log(post)
        const div = document.createElement("div");
        div.classList.add("single-card");
        div.innerHTML =`
        <h2>${post.title}</h2>
        <p>${post.body}</p>
    
        
        `;
        dipc.appendChild(div);
        
        
       });
      


     }
     loadData()