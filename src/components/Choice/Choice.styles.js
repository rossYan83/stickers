import styled from "styled-components";

export const ChoiceBox = styled.div`
  width: 100%;
  max-width: 520px;
  min-height: 64px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #fff;
`;

export const ChoiceLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #aaa;
  white-space: nowrap;
`;

export const ChoiceDivider = styled.div`
  width: 1px;
  height: 28px;
  background: #e0e0e0;
  flex-shrink: 0;
`;

export const ChoiceText = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #111;
`;

export const ChoicePlaceholder = styled.span`
  font-size: 0.9rem;
  color: #bbb;
  font-style: italic;
`;