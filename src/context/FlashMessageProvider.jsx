import React, { createContext, useContext, useState } from "react";

const FlashMessageContext = createContext();

export function FlashMessageProvider({ children }) {
  const [message, setMessage] = useState(() => {
  const storedMessage = sessionStorage.getItem("FlashMessage");
    return storedMessage ? JSON.parse(storedMessage) : null;
  });

  const showMessage = (type, text, persist = false) => {
    const msg = { type, text };
    if (persist) {
      sessionStorage.setItem("FlashMessage", JSON.stringify(msg));
    }
    setMessage(msg);
  };

  const clearMessage = () => {
    setMessage(null);
    sessionStorage.removeItem("FlashMessage");
  };

  return (
    <FlashMessageContext.Provider
      value={{ message, showMessage, clearMessage }}
    >
      {children}
    </FlashMessageContext.Provider>
  );
}

export const useFlashMessage = () => useContext(FlashMessageContext);
