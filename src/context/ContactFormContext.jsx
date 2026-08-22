/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const ContactFormContext = createContext();

export const ContactFormProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openForm = (service = '') => {
    setSelectedService(service);
    setIsOpen(true);
  };
  const closeForm = () => setIsOpen(false);

  return (
    <ContactFormContext.Provider value={{ isOpen, openForm, closeForm, selectedService, setSelectedService, setIsOpen }}>
      {children}
    </ContactFormContext.Provider>
  );
};

export const useContactFormContext = () => {
  const context = useContext(ContactFormContext);
  if (!context) {
    throw new Error('useContactFormContext must be used within ContactFormProvider');
  }
  return context;
};
