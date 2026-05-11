import styled from "styled-components";

export const AppWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  gap: 2rem;
`;

export const Header = styled.header`
  text-align: center;

  h1 {
    font-size: 1.8rem;
    font-weight: 700;
    color: #111;
  }

  p {
    margin-top: 0.25rem;
    font-size: 0.9rem;
    color: #888;
  }
`;