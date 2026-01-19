import BlogCard from "@/components/modules/homepages/BlogeCard";

import { blogsServices } from "@/services/blogs.service";
import { BlogPost } from "@/types";
// import { userService } from "@/services/user.service";
// import { cookies } from "next/headers";





// http://localhost:5000/api/auth/get-session
export default async function Home() {
//  const {data,error}= await userService.getSession()
//  console.log(data)
//  console.log(error)

const {data}= await blogsServices.getBolgesPost({
    isFeatured:true
    // search:"abcd"
},
{
      cache: "no-store",
      revalidate:10
    }
)
// console.log(data.data.data)
   return (
    <div className="grid grid-cols-3 max-w-7xl mx-auto px-4 gap-6">
      {data.data.data.map((post: BlogPost) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>  );
}
