import { Component } from "react";
import Sticker from "../Sticker/Sticker";
import { Box } from "./StickerList.styles";

class StickerList extends Component {
  render() {
    const { stickers, selected, onSelect } = this.props;

    return (
      <Box as="ul">
        {stickers.map((s) => (
          <li key={s.label}>
            <Sticker
              img={s.img}
              label={s.label}
              isActive={selected === s.label}
              onClick={() => onSelect(s.label)}
            />
          </li>
        ))}
      </Box>
    );
  }
}

export default StickerList;
