import { ChoiceBox, ChoiceLabel, ChoiceDivider, ChoiceText, ChoicePlaceholder } from "./Choice.styles";

function Choice({ selected }) {
  return (
    <ChoiceBox>
      <ChoiceLabel>Selected</ChoiceLabel>
      <ChoiceDivider />
      {selected
        ? <ChoiceText>{selected}</ChoiceText>
        : <ChoicePlaceholder>Click a sticker to choose…</ChoicePlaceholder>
      }
    </ChoiceBox>
  );
}

export default Choice;