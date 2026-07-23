import { useState } from "react";
import { FaPen, FaImage } from "react-icons/fa";
import api from "../services/api";


function CreatePost() {

  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    category: "",
    tags: "",
    content: "",
  });


  const [image, setImage] = useState(null);



  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };



  const handleImageChange = (e) => {

    setImage(e.target.files[0]);

  };



  const handleSubmit = async (e) => {

    e.preventDefault();


    try {


      const postData = new FormData();


      postData.append("title", formData.title);
      postData.append("excerpt", formData.excerpt);
      postData.append("category", formData.category);
      postData.append("tags", formData.tags);
      postData.append("content", formData.content);


      if(image){
        postData.append("image", image);
      }



      const { data } = await api.post(
        "/posts",
        postData,
        {
          headers:{
            "Content-Type":"multipart/form-data",
          },
        }
      );


      alert("Post Created Successfully");

      console.log(data);



      setFormData({
        title:"",
        excerpt:"",
        category:"",
        tags:"",
        content:"",
      });


      setImage(null);



    } catch(error){

      console.log(error);


      alert(
        error.response?.data?.message ||
        "Failed to create post"
      );

    }

  };





  return (

    <div className="max-w-5xl mx-auto px-6 py-10">


      <div className="bg-white rounded-3xl shadow-xl p-10">



        <div className="flex items-center gap-3 mb-8">

          <FaPen className="text-violet-600 text-3xl"/>


          <h1 className="text-4xl font-bold text-slate-900">
            Create Blog Post
          </h1>


        </div>





        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >




          <div>

            <label className="block font-semibold mb-2 text-slate-700">
              Title
            </label>


            <input

              type="text"

              name="title"

              value={formData.title}

              onChange={handleChange}

              placeholder="Enter title"

              className="w-full px-5 py-4 rounded-xl border border-slate-300 text-slate-900"

            />

          </div>







          <div>

            <label className="block font-semibold mb-2 text-slate-700">
              Excerpt
            </label>


            <input

              type="text"

              name="excerpt"

              value={formData.excerpt}

              onChange={handleChange}

              placeholder="Short description"

              className="w-full px-5 py-4 rounded-xl border border-slate-300 text-slate-900"

            />


          </div>








          <div>

            <label className="block font-semibold mb-2 text-slate-700">
              Category
            </label>


            <input

              type="text"

              name="category"

              value={formData.category}

              onChange={handleChange}

              placeholder="Technology"

              className="w-full px-5 py-4 rounded-xl border border-slate-300 text-slate-900"

            />


          </div>








          <div>

            <label className="block font-semibold mb-2 text-slate-700">
              Tags
            </label>


            <input

              type="text"

              name="tags"

              value={formData.tags}

              onChange={handleChange}

              placeholder="React, Node, MongoDB"

              className="w-full px-5 py-4 rounded-xl border border-slate-300 text-slate-900"

            />


          </div>








          {/* IMAGE UPLOAD */}

          <div>


            <label className="block font-semibold mb-2 text-slate-700">

              Upload Cover Image

            </label>



            <div className="flex items-center gap-3">


              <FaImage className="text-violet-600 text-xl"/>


              <input

                type="file"

                accept="image/*"

                onChange={handleImageChange}

                className="text-slate-700"

              />


            </div>



            {
              image && (

                <p className="mt-2 text-sm text-green-600">

                  Selected: {image.name}

                </p>

              )
            }


          </div>









          <div>


            <label className="block font-semibold mb-2 text-slate-700">
              Content
            </label>



            <textarea

              name="content"

              rows="8"

              value={formData.content}

              onChange={handleChange}

              placeholder="Write your blog..."

              className="w-full px-5 py-4 rounded-xl border border-slate-300 text-slate-900 resize-none"

            />



          </div>







          <button

            type="submit"

            className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 rounded-xl text-white font-semibold hover:scale-105 transition"

          >

            <FaPen/>

            Publish Post

          </button>





        </form>



      </div>



    </div>

  );

}


export default CreatePost;