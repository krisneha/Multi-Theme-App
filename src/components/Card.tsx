import React from 'react';

interface CardProps {
  title: string;
  content: string;
  theme: string;
}

const Card: React.FC<CardProps> = ({ title, content, theme }) => {
  return (
    <div className={`card ${theme}`}>
      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
};

export default Card;