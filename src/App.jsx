import { useState } from 'react'
import "./App.css";

import ContactForm from "./components/ContactForm/ContactForm.jsx";
import ContactList from "./components/ContactList/ContactList.jsx";
import SearchBox from "./components/SearchBox/SearchBox.jsx";
import Contact from './components/Contact/Contact.jsx';
function App() {
const [contacts, setContacts] = useState(() => {
  const savedContacts = localStorage.getItem("contacts");
  const parsedContacts = savedContacts ? JSON.parse(savedContacts) : null;

  if (parsedContacts && parsedContacts.length > 0) {
    return parsedContacts;
  } else {
    const defaultContacts = [
      { id: 'id-1', name: 'Rosie Simpson', number: '459-12-56' },
      { id: 'id-2', name: 'Hermione Kline', number: '443-89-12' },
      { id: 'id-3', name: 'Eden Clements', number: '645-17-79' },
      { id: 'id-4', name: 'Annie Copeland', number: '227-91-26' },
    ];
    localStorage.setItem("contacts", JSON.stringify(defaultContacts));
    return defaultContacts;
  }
});



const addContact = (contact) => {
  const updatedContacts = [...contacts, contact];
  setContacts(updatedContacts);
  localStorage.setItem("contacts", JSON.stringify(updatedContacts));
};

const [filter, setFilter] = useState("");
const handleFilterChange = (value) => setFilter(value);
const filteredContacts = contacts.filter(contact =>
  contact.name.toLowerCase().includes(filter.toLowerCase())
);

const deleteContact = (id) => {
  const updatedContacts = contacts.filter(contact => contact.id !== id);
  setContacts(updatedContacts);
  localStorage.setItem("contacts", JSON.stringify(updatedContacts));
};


  return (
    <div>
      <h1>Phonebook</h1>
      <ContactForm onAddContact={addContact} />
      <SearchBox filter={filter} onFilterChange={handleFilterChange} />
      <ContactList contacts={filteredContacts} onDeleteContact={deleteContact} />
    </div>
  );
}

export default App;
