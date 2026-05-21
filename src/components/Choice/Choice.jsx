import { Component } from "react";
import { ChoiceBox, ChoiceLabel, ChoiceDivider, ChoiceText, ChoicePlaceholder } from "./Choice.styles";

class Choice extends Component {
  render() {
    const { selected } = this.props;

    return (
      <ChoiceBox>
        <ChoiceLabel>Selected</ChoiceLabel>
        <ChoiceDivider />
        {selected ? (
          <ChoiceText>{selected}</ChoiceText>
        ) : (
          <ChoicePlaceholder>Click a sticker to choose...</ChoicePlaceholder>
        )}
      </ChoiceBox>
    );
  }
}

export default Choice;
