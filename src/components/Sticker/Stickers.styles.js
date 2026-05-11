import styled from "styled-components";

export const StickerCard = styled.button`
  width: 120px;
  background: #fff;
  border: 2px solid ${({ $active }) => $active ? "#111" : "#e0e0e0"};
  border-radius: 12px;
  padding: 1rem 0.75rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
  outline: none;
  transition: border-color 0.2s ease, transform 0.15s ease;

  &:hover {
    border-color: #111;
    transform: translateY(-2px);
  }
`;

export const StickerImg = styled.img`
  width: 64px;
  height: 64px;
  object-fit: contain;
  pointer-events: none;
`;

export const StickerLabel = styled.span`
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ $active }) => $active ? "#111" : "#aaa"};
  text-align: center;
`;