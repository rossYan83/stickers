import { Component } from "react";
import { StickerCard, StickerImg, StickerLabel } from "./Stickers.styles";

class Sticker extends Component {
  render() {
    const { img, label, isActive, onClick } = this.props;

    return (
      <StickerCard $active={isActive} onClick={onClick}>
        <StickerImg src={img} alt={label} />
        {isActive && <StickerLabel>{label}</StickerLabel>}
      </StickerCard>
    );
  }
}

export default Sticker;
