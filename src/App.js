import React from "react";
import "./styles.css";
import "./styles/tailwind-pre-build.css";
import Body from "./components/Body";

export default function App() {
  return (
    <>
      <div className="text-2xl font-bold">Hello</div>
      <Body />
    </>
  );
}
