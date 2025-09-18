import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const textToUppercase = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };

  const textToLowercase = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };

  const clear = () => {
    setText("");
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  // Word count & reading time
  const words = text.split(" ").filter((element) => element.length !== 0).length;
  const readTime = (words * 0.008).toFixed(2); // ~125 wpm

  return (
    <div className="container my-3" style={{color:props.mode==='dark'?'light':'dark'}}>
      {/* Textarea input */}
      <div className="form-group">
        <label htmlFor="exampleTextarea" className="h5">
          {props.message}
        </label>
        <textarea
          className="form-control my-3"
          onChange={handleOnChange}
          style = {{backgroundColor:props.mode==='dark'?'grey':'white'}}
          value={text}
          id="exampleTextarea"
          rows={8}
          placeholder="Enter your message here"
          maxLength={400}
        />
      </div>

      {/* Buttons */}
      <div className="d-flex flex-wrap">
        <button
          type="button"
          className="btn btn-primary mx-2 my-1"
          onClick={textToUppercase}
          disabled={text.length === 0}
        >
          Convert to Uppercase
        </button>

        <button
          type="button"
          className="btn btn-success mx-2 my-1"
          onClick={textToLowercase}
          disabled={text.length === 0}
        >
          Convert to Lowercase
        </button>

        <button
          type="button"
          className="btn btn-danger mx-2 my-1"
          onClick={clear}
          disabled={text.length === 0}
        >
          Clear Text
        </button>
      </div>

     
      <div className="container my-4 p-3 border rounded shadow-sm bg-light" style = {{color:props.mode==='dark'?'black':'black'}}>
        <h2 className="mb-3">Your Text Summary</h2>
        <p>
          <b>Words:</b> {words} &nbsp; | &nbsp; <b>Characters:</b> {text.length}
        </p>
        <p>
          <b>Estimated Reading Time:</b> {readTime} minutes
        </p>

        <h3 className="mt-4">Preview</h3>
        <p className="p-2 bg-white border rounded">
          {text.length > 0 ? text : "Enter text above to preview"}
        </p>
      </div>
    </div>
  );
}
