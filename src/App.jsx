import { useEffect, useState } from "react";

function App() {
  const [data, setPosts] = useState([]);
  const [body, setBody] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
<>
      {
      data.map(post => (

        <div key={post.id} >
          <p onClick={() => setBody(post.id)}>
            {post.title}
         </p>


    {body === post.id && (
        <p>{post.body}</p>
   )}

        </div>

      )
      
      )}

    </>
    );
}

export default App;
