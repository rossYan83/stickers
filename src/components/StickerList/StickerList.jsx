import Sticker from "../Sticker/Sticker";
import { Grid } from "./StickerList.styles";

function StickerList({ stickers, selected, onSelect }) {
  return (
    <Grid>
      {stickers.map((s) => (
        <Sticker
          key={s.label}
          img={s.img}
          label={s.label}
          isActive={selected === s.label}
          onClick={() => onSelect(s.label)}
        />
      ))}
    </Grid>
  );
}

export default StickerList;