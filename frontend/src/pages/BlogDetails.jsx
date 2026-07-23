import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import api from "../services/api";
import useAuth from "../hooks/useAuth";

import CommentList from "../components/comment/CommentList";
import Loader from "../components/common/Loader";
import LikeButton from "../components/blog/LikeButton";
import DeleteButton from "../components/blog/DeleteButton";


function BlogDetails() {

  const { id } = useParams();

  const { user } = useAuth();


  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    let mounted = true;


    async function loadPost(){

      try{

        const {data} = await api.get(`/posts/${id}`);


        if(mounted){

          setPost(data.post);

        }


      }catch(error){

        console.error(
          "Error loading post:",
          error
        );

      }
      finally{

        if(mounted){

          setLoading(false);

        }

      }

    }


    loadPost();



    return()=>{

      mounted=false;

    };


  },[id]);





  if(loading){

    return <Loader text="Loading Blog..." />;

  }




  if(!post){

    return (

      <h2 className="text-center text-red-500 text-2xl mt-10">

        Post not found.

      </h2>

    );

  }





  const isOwner =
    user &&
    user._id === post.author?._id;





  return (

    <div className="max-w-5xl mx-auto">


      {/* Cover Image */}

      {
        post.coverImage && (

          <img

            src={`${import.meta.env.VITE_API_URL}${post.coverImage}`}

            alt={post.title}

            className="w-full h-96 object-cover rounded-xl"

          />

        )

      }




      {/* Title */}

      <h1 className="text-5xl font-bold mt-8">

        {post.title}

      </h1>





      {/* Meta */}

      <div className="flex gap-6 text-gray-600 mt-4">


        <span>

          👤 {post.author?.username}

        </span>



        <span>

          📅 
          {new Date(post.createdAt)
          .toLocaleDateString()}

        </span>



        <span>

          ❤️ {post.likes?.length || 0}

        </span>


      </div>





      {/* Category + Like */}


      <div className="mt-5 flex items-center gap-4">


        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded">

          {post.category}

        </span>



        <LikeButton

          post={post}

          setPost={setPost}

        />


      </div>





      {/* Tags */}


      {
        post.tags?.length > 0 && (

          <div className="flex flex-wrap gap-2 mt-4">


            {
              post.tags.map(tag=>(

                <span

                  key={tag}

                  className="bg-gray-200 px-3 py-1 rounded-full"

                >

                  #{tag}

                </span>

              ))

            }


          </div>

        )
      }






      {/* Content */}


      <div className="mt-8 whitespace-pre-wrap leading-8 text-lg">

        {post.content}

      </div>







      {/* Edit Delete */}


      {
        isOwner && (

          <div className="flex gap-4 mt-10">


            <Link

              to={`/edit/${post._id}`}

              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded"

            >

              Edit Post

            </Link>



            <DeleteButton

              postId={post._id}

            />


          </div>

        )

      }






      {/* Comments */}

      <CommentList

        postId={post._id}

      />


    </div>

  );

}


export default BlogDetails;