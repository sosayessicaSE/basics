import { useState } from "react";

function Button() {
  const [emoji, setEmoji] = useState("");

  function changeEmoji(this_emoji) {
    setEmoji(this_emoji);
  }

  return (
    <>
      <h1>{emoji}</h1>

      <button onClick={() => changeEmoji("🚀")}>Click me for 🚀</button>
      <button onClick={() => changeEmoji("🤖")}>Click me for 🤖</button>
      <button onClick={() => changeEmoji("🏠")}>Click me for 🏠</button>

      <button onClick={() => changeEmoji("")}>RESET</button>
    </>
  );
}

export default Button;
