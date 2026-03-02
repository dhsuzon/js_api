
     const loadTodo = () =>{
        fetch('https://jsonplaceholder.typicode.com/todos')
      .then(res => res.json())
      .then(json => allToDo(json))
     }
    
     const dipc = document.querySelector("#sec");
     dipc.innerHTML=""

     const allToDo =(posts)=>{
       posts.forEach(post => {
        console.log(post)
        const div = document.createElement("div");
        div.classList.add("single-card");
        div.innerHTML =`
        <p>${post.completed}</p>
        ${post.completed === true ? `<i class="fa-solid fa-square-check"></i>`:`<i class="fa-regular fa-square-check"></i>`}
        <h4>${post.title}</h4>

        
    
        
        `;
        dipc.appendChild(div);
        
        
       });
      


     }
     loadTodo()