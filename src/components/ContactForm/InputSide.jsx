import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const InputSideWrapper = styled.form`
  height: auto;
  width: 80%;
  padding-bottom: 100px;
  margin-left:10%;
  position: relative;
  padding: 10px 10px 100px 10px;
`;

const InputWrapper = styled.div`
  border: 2px solid transparent;
  width: 90%;
  padding-left: 10px;
  display: flex;
  flex-direction: column;
`;

const Input = styled.input`
  color: #333;
  width: 100%;
  font-size: 15px;
  padding: 8px;
  border-bottom: 1px solid rgb(100, 21, 173);
  border-left: 1px solid transparent;
  border-right: 1px solid transparent;
  border-top: 1px solid transparent;
  outline: 0px transparent !important;
`;

const MessageInput = styled.textarea`
  width: 100%;
  color: #000;
  font-size: 15px;
  padding: 10px;
  border-bottom: 1px solid rgb(100, 21, 173);
  border-left: 1px solid transparent;
  border-right: 1px solid transparent;
  border-top: 1px solid transparent;
  outline: 0px transparent !important;
`;

const SubMitButton = styled.input`
  position: absolute;
  bottom: 20px;
  right: 20px;
  padding: 10px;
  background-color: black;
  color: rgb(254, 114, 114);
  border: none;
  border: solid 2px rgb(254, 114, 114);
  border-radius: 5px;
  padding: 12px 25px 12px 24px;
  cursor: pointer;

  &:hover {
    background-color: rgb(254, 114, 114);
    color: #000;
  }
`;

const LoadingButton = styled.button`
  position: absolute;
  bottom: 20px;
  right: 20px;
  padding: 10px;
  background-color: rgb(8, 8, 63);
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 12px 25px 12px 24px;
  cursor: pointer;
`;

const InputSide = () => {
    const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [buttonLoading, setButtonLoading] = React.useState(false);

  const nameHandler = (e) => {
    setName(e.target.value);
  };

  const emailHandler = (e) => {
    setEmail(e.target.value);
  };

  const phoneHandler = (e) => {
    setPhone(e.target.value);
  };
  const messageHandler = (e) => {
    setMessage(e.target.value);
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('https://formspree.io/f/xpzgzbyy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, phone, message }),
    });

    if (response.ok) {
        alert('Form Submitted');
      } else {
        alert('Failed to submit form');
      }
     if (response.ok) {
        navigate('/success');
        setButtonLoading(false);
      } else {
        alert('Failed to submit form');
      }
    };
    return (
        <InputSideWrapper onSubmit={handleSubmit}>
        <InputWrapper>
          <p>Name</p>
          <Input type="text" required placeholder="Pie Lover" value={name} onChange={nameHandler} />
        </InputWrapper>
        <InputWrapper>
          <p>Email</p>
          <Input
            type="email"
            placeholder="humble@pie.com"
            value={email}
            onChange={emailHandler}
            required
          />
        </InputWrapper>
        <InputWrapper>
          <p>Phone</p>
          <Input
            type="tel"
            required
            placeholder="+12346789 101112"
            value={phone}
            onChange={phoneHandler}
          />
        </InputWrapper>
        <InputWrapper>
          <p>Message</p>
          <MessageInput
            required
            placeholder="Dear Rock n Roll Pie Kitchen...."
            value={message}
            onChange={messageHandler}
          />
        </InputWrapper>
        {buttonLoading ? (
          <LoadingButton>Loading...</LoadingButton>
        ) : (
          <SubMitButton type="submit" value="Send Message" />
        )}
      </InputSideWrapper>
    );
  };
  
  export default InputSide;