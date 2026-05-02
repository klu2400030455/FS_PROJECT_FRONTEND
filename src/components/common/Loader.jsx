import React from 'react';

export default function Loader({ size = 'medium', message = 'Loading...' }) {
  const sizeClasses = {
    small: 'loader-small',
    medium: 'loader-medium',
    large: 'loader-large'
  };

  return (
    <div className="loader">
      <div className={`spinner ${sizeClasses[size]}`}></div>
      {message && <p className="loader-message">{message}</p>}
    </div>
  );
}