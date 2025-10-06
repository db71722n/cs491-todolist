import React from 'react';

const Card = ({ name, idd }) => {
  return (
    <div>
      <h2>Card {idd}</h2>
      <p>This is card: {name}</p>
    </div>
  );
};

export default Card;