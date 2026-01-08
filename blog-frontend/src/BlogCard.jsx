import React from "react";

export default function BlogCard({title,desc}){
  return(
    <div className="card">
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}



