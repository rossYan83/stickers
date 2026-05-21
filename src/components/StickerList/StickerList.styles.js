import styled from "styled-components";

export const Box = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  max-width: 520px;
  list-style: none;
  padding: 0;
  margin: 0;

  & > li {
    list-style: none;
  }
`;