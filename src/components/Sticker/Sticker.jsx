import { StickerCard, StickerImg, StickerLabel } from "./Stickers.styles";

function Sticker({ img, label, isActive, onClick }) {
  return (
    <StickerCard $active={isActive} onClick={onClick}>
      <StickerImg src={img} alt={label} />
      <StickerLabel $active={isActive}>{label}</StickerLabel>
    </StickerCard>
  );
}

export default Sticker;