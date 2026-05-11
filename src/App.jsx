import { useState } from "react";
import { GlobalStyle } from "./styles/globalStyles";
import { AppWrapper, Header } from "./styles/appStyles";
import Choice from "./components/Choice/Choice";
import StickerList from "./components/StickerList/StickerList";
import stickers from "./data/stickers.json";

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <GlobalStyle />
      <AppWrapper>
        <Header>
          <h1>Sticker Picker</h1>
          <p>CHOOSE YOUR VIBE</p>
        </Header>
        <Choice selected={selected} />
        <StickerList stickers={stickers} selected={selected} onSelect={setSelected} />
      </AppWrapper>
    </>
  );
}

export default App;