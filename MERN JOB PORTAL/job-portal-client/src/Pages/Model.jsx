// src/components/Modal.js

import React from 'react';

const Modal = ({ show, onClose, children }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-4 rounded">
        <button className="float-right" onClick={onClose}>Close</button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
