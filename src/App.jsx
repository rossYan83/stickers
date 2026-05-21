import { Component } from "react";
import { GlobalStyle } from "./styles/globalStyles";
import { AppWrapper, Header } from "./styles/appStyles";
import Choice from "./components/Choice/Choice";
import StickerList from "./components/StickerList/StickerList";
import stickers from "./data/stickers.json";

class App extends Component {
  
  constructor(props) {
    super(props);
    this.state = {
      selected: null,
    };
    this.handleSelect = this.handleSelect.bind(this);
  }

  handleSelect(selected) {
    this.setState({ selected });
  }

  render() {
    const { selected } = this.state;

    return (
      <>
        <GlobalStyle />
        <AppWrapper>
          <Header>
            <h1>Sticker Picker</h1>
            <p>CHOOSE YOUR VIBE</p>
          </Header>
          <Choice selected={selected} />
          <StickerList
            stickers={stickers}
            selected={selected}
            onSelect={this.handleSelect}
          />
        </AppWrapper>
      </>
    );
  }
}

export default App;
