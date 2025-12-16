import { Component } from "react";
import "./App.css";
import Button from "./components/button";
import HelloWorld from "./components/HelloWorld";

function App() {
  return (
    <>
      <HelloWorld />
      <div className="button-group">
        <Button>Get Started</Button>
        <Button>Follow Me!</Button>
      </div>
    </>
  );
}

export default App;
