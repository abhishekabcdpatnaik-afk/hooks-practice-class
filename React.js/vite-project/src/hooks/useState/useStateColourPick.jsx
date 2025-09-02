import React, { useState } from 'react';

export default function UseStateColourPick() {
  const [colour, setColour] = useState("red");
console.log(colour, "colour");
  const colours = [
    { label: "Red", value: "#ff2600ff" },
    { label: "Green", value: "rgba(38, 255, 34, 0.87)" },
    { label: "blue", value: "hsla(236, 100%, 57%, 0.99)" },
    { label: "yellow", value: "rgba(255, 255, 34, 0.84)" },
  ];
  const onchangeFun = (e) => {
    setColour(e.target.value);
  };
  console.log(colour, "colour");
  return (
    <>
      <select value={colour}
        onChange={onchangeFun}>
        {colours?.map((colour) => {
          return <option value={colour.value}
          >{colour.label}</option>
        })}
      </select>
      <div style={{
        backgroundColor: colour,
        width: "100px",
        height: "100px",
        marginTop: "20PX",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}>

      </div>
    </>
  )
}

