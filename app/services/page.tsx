'use client'

interface Service {
id: number;
title: string;
body: string;
}
interface ServicesResponse {
posts: Service[];
}

export default async function ServiceAPIResponse() {

 const data = await fetch('https://dummyjson.com/posts?limit=6')
  const post: ServicesResponse = await data.json()
return(
    <div className="mx-auto h-screen">
        <div className="flex flex-row border-2 p-10 m-5">
        {post.posts.map((post) => (

            <div key={post.id} className="border-2 m-5 p-10 w-80">
                <h1 className="font-bold mb-2">
                    {post.title}
                </h1>
                <p>
                    {post.body}
                </p>
            </div>
        ))}
            </div>

        </div>
        

);
}