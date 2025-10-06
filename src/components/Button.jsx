// Button.jsx component (simple, reusable, beginner-friendly)
import React from 'react';

const Button = ({ variant, children, onClick }) => {
const baseStyle = 'px-4 py-2 rounded font-bold';
const variantStyle = variant === 'secondary' ? 'bg-gray-500 text-white hover:bg-gray-600' : 'bg-blue-500 text-white hover:bg-blue-600';

return (
<button className={`${baseStyle} ${variantStyle}`} onClick={onClick}>
{children}
</button>
);
};

export default Button;