import React from 'react';
import * as Icon from 'react-feather';
import { Fade } from "react-awesome-reveal";
import styled from 'styled-components';
import Pies from '../../images/pies-2.jpg'

const MessageWrapper = styled.div`
  /* margin-top: 150px; */
  display: flex;
  width: 100vw;
  height: 70vh;
  background-image: url(${Pies});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  /* background-color: green; */
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const SuccessMessage = styled.h2`
  font-size: 25px;
  color: #800080;
  background-color: #fff;
  text-align: center;
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const SuccessPage = () => {
  return (
    <React.Fragment>
      <Fade bottom duration={700} distance="60px">
        <MessageWrapper>
          <Icon.CheckCircle color="#800080" style={{ width: 100, height: 100 }} />
          <SuccessMessage className="success-message">MESSAGE SENT SUCCESSFULLY <br/> ROCK AND ROLL PIE TEAM WILL GET BACK TO YOU ASAP</SuccessMessage>
        </MessageWrapper>
      </Fade>
    </React.Fragment>
  );
};

export default SuccessPage;