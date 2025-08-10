import { useEffect, useState, useRef } from "react";

//Blogging App using Hooks
export default function Blog(){

    const [blog,setBlog] = useState([]);
    // const [title,setTitle] = useState("");
    // const [content,setContent] = useState("");
    const [formData,setFormData] = useState({title:"",content:""});
    const titleRef = useRef(null);
    
    //Passing the synthetic event as argument to stop refreshing the page on submit
    function handleSubmit(e){
        e.preventDefault();
        setBlog([formData,...blog]);
        // setTitle("");
        // setContent("");
        setFormData({title:"",content:""});
        titleRef.current.focus();
    }

    useEffect(()=>{
        titleRef.current.focus();
    },[]);

    useEffect(()=>{
        if(blog.length && blog[0].title){
            document.title = blog[0].title;
        }else{
            document.title = "No Blogs";
        }
    },[blog]);

    function delBlog(i){
        // let blgarr = [...blog];
        // blgarr.splice(i,1);
        // setBlog([...blgarr]);

        setBlog(blog.filter((blog,index)=>i!==index));
    }

    return(
        <>
        {/* Heading of the page */}
        <h1>Write a Blog!</h1>

        {/* Division created to provide styling of section to the form */}
        <div className="section">

        {/* Form for to write the blog */}
            <form onSubmit={handleSubmit}>

                {/* Row component to create a row for first input field */}
                <Row label="Title">
                        <input className="input"
                                placeholder="Enter the Title of the Blog here.." value={formData.title} ref={titleRef} onChange={(e)=>setFormData({title:e.target.value,content:formData.content})}/>
                </Row >

                {/* Row component to create a row for Text area field */}
                <Row label="Content">
                        <textarea className="input content"
                                placeholder="Content of the Blog goes here.." value={formData.content} onChange={(e)=>setFormData({title:formData.title,content:e.target.value})} required/>
                </Row >

                {/* Button to submit the blog */}            
                <button className = "btn">ADD</button>
            </form>
                     
        </div>

        <hr/>

        {/* Section where submitted blogs will be displayed */}
        <h2> Blogs </h2>
            {blog.map((blg,i)=>(
                <div className="blog" key={i}>
                    <h3>{blg.title}</h3>
                    <p>{blg.content}</p>
                    <button className = "btn remove" onClick={()=>delBlog(i)}>DELETE</button>
                </div>
            ))}
        </>
        )
    }

//Row component to introduce a new row section in the form
function Row(props){
    const{label} = props;
    return(
        <>
        <label>{label}<br/></label>
        {props.children}
        <hr />
        </>
    )
}
